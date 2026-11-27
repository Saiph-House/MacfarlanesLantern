import { getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const GOOGLE_DRIVE_SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.activity',
  'https://www.googleapis.com/auth/drive.activity.readonly',
  'https://www.googleapis.com/auth/drive.appdata',
  'https://www.googleapis.com/auth/drive.apps.readonly',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.install',
  'https://www.googleapis.com/auth/drive.meet.readonly',
  'https://www.googleapis.com/auth/drive.metadata',
  'https://www.googleapis.com/auth/drive.metadata.readonly',
  'https://www.googleapis.com/auth/drive.photos.readonly',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.scripts',
] as const;

export interface DriveItem {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  parents?: string[];
}

const FOLDER_MIME = 'application/vnd.google-apps.folder';

// Reuse existing Firebase app if already initialized
const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of GOOGLE_DRIVE_SCOPES) {
  provider.addScope(scope);
}
provider.setCustomParameters({ prompt: 'select_account' });

// Strict in-memory OAuth access token cache (never written to localStorage or sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export const initDriveAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.();
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
};

export const signInWithGoogleDrive = async (): Promise<{
  user: User;
  accessToken: string;
}> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Google Drive access token was not returned. Please try signing in again.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getDriveAccessToken = (): string | null => cachedAccessToken;

export const signOutGoogleDrive = async (): Promise<void> => {
  await auth.signOut();
  cachedAccessToken = null;
};

/** Escapes single quotes and backslashes for Google Drive v3 search queries */
function escapeDriveQuery(raw: string): string {
  return raw.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

/** Validates that a link is a safe https:// URL before exposing it in an anchor */
export function getSafeHttpsUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function isDriveFolder(item: DriveItem): boolean {
  return item.mimeType === FOLDER_MIME;
}

export function isReadableTextItem(item: DriveItem): boolean {
  return (
    item.mimeType === 'application/json' ||
    item.mimeType === 'text/plain' ||
    item.mimeType === 'text/markdown' ||
    item.mimeType === 'application/vnd.google-apps.document' ||
    item.name.endsWith('.md') ||
    item.name.endsWith('.json') ||
    item.name.endsWith('.txt')
  );
}

async function driveFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const token = getDriveAccessToken();
  if (!token) {
    throw new Error('NOT_AUTHENTICATED');
  }
  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${token}`);
  const res = await fetch(url, { ...init, headers });
  if (res.status === 401) {
    cachedAccessToken = null;
    throw new Error('TOKEN_EXPIRED');
  }
  if (!res.ok) {
    let detail = `Google Drive request failed (${res.status})`;
    try {
      const errJson = await res.json();
      if (errJson?.error?.message) {
        detail = String(errJson.error.message);
      }
    } catch {
      // keep generic status message
    }
    throw new Error(detail);
  }
  return res;
}

export async function listDriveFolders(searchTerm = ''): Promise<DriveItem[]> {
  const parts = [`mimeType = '${FOLDER_MIME}'`, 'trashed = false'];
  if (searchTerm.trim()) {
    parts.push(`name contains '${escapeDriveQuery(searchTerm.trim())}'`);
  }
  const params = new URLSearchParams({
    q: parts.join(' and '),
    fields: 'files(id, name, mimeType, modifiedTime, webViewLink, parents)',
    orderBy: 'modifiedTime desc',
    pageSize: '40',
  });
  const res = await driveFetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`);
  const data = await res.json();
  return Array.isArray(data.files) ? (data.files as DriveItem[]) : [];
}

export async function listFilesInFolder(folderId: string, searchTerm = ''): Promise<DriveItem[]> {
  const parts = [`'${escapeDriveQuery(folderId)}' in parents`, 'trashed = false'];
  if (searchTerm.trim()) {
    parts.push(`name contains '${escapeDriveQuery(searchTerm.trim())}'`);
  }
  const params = new URLSearchParams({
    q: parts.join(' and '),
    fields: 'files(id, name, mimeType, modifiedTime, size, webViewLink, parents)',
    orderBy: 'folder,modifiedTime desc',
    pageSize: '60',
  });
  const res = await driveFetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`);
  const data = await res.json();
  return Array.isArray(data.files) ? (data.files as DriveItem[]) : [];
}

export async function searchUnfiledDriveDocuments(
  excludeFolderId: string,
  searchTerm: string
): Promise<DriveItem[]> {
  const parts = ['trashed = false', `not '${escapeDriveQuery(excludeFolderId)}' in parents`];
  if (searchTerm.trim()) {
    parts.push(`name contains '${escapeDriveQuery(searchTerm.trim())}'`);
  }
  const params = new URLSearchParams({
    q: parts.join(' and '),
    fields: 'files(id, name, mimeType, modifiedTime, size, webViewLink, parents)',
    orderBy: 'modifiedTime desc',
    pageSize: '25',
  });
  const res = await driveFetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`);
  const data = await res.json();
  return Array.isArray(data.files) ? (data.files as DriveItem[]) : [];
}

export async function createDriveFolder(
  name: string,
  parentFolderId?: string
): Promise<DriveItem> {
  const metadata: Record<string, unknown> = {
    name: name.trim(),
    mimeType: FOLDER_MIME,
  };
  if (parentFolderId) {
    metadata.parents = [parentFolderId];
  }
  const res = await driveFetch(
    'https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType,modifiedTime,webViewLink,parents',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(metadata),
    }
  );
  return (await res.json()) as DriveItem;
}

export async function readDriveFileText(item: DriveItem): Promise<string> {
  if (item.mimeType === 'application/vnd.google-apps.document') {
    const res = await driveFetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(
        item.id
      )}/export?mimeType=text/plain`
    );
    return await res.text();
  }
  const res = await driveFetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(item.id)}?alt=media`
  );
  return await res.text();
}

export async function createOrUpdateDriveTextFile(options: {
  fileName: string;
  content: string;
  mimeType: string;
  folderId: string;
  existingFileId?: string;
}): Promise<DriveItem> {
  const { fileName, content, mimeType, folderId, existingFileId } = options;
  const boundary = `lantern_boundary_${Date.now()}`;
  const metadata: Record<string, unknown> = {
    name: fileName.trim(),
    mimeType,
  };
  if (!existingFileId) {
    metadata.parents = [folderId];
  }

  const multipartBody =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: ${mimeType}; charset=UTF-8\r\n\r\n` +
    `${content}\r\n` +
    `--${boundary}--`;

  const url = existingFileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(
        existingFileId
      )}?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink,parents`
    : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink,parents';

  const res = await driveFetch(url, {
    method: existingFileId ? 'PATCH' : 'POST',
    headers: {
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body: multipartBody,
  });

  return (await res.json()) as DriveItem;
}

export async function moveFileToProjectFolder(
  file: DriveItem,
  targetFolderId: string
): Promise<DriveItem> {
  const params = new URLSearchParams({
    addParents: targetFolderId,
    fields: 'id,name,mimeType,modifiedTime,size,webViewLink,parents',
  });
  if (file.parents && file.parents.length > 0) {
    params.set('removeParents', file.parents.join(','));
  }
  const res = await driveFetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?${params.toString()}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    }
  );
  return (await res.json()) as DriveItem;
}

export async function trashDriveFile(fileId: string): Promise<void> {
  await driveFetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ trashed: true }),
  });
}
