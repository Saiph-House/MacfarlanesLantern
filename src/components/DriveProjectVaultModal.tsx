import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  CloudUpload,
  ExternalLink,
  FilePlus2,
  FileText,
  Folder,
  FolderInput,
  FolderPlus,
  HardDrive,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import {
  createDriveFolder,
  createOrUpdateDriveTextFile,
  DriveItem,
  getSafeHttpsUrl,
  initDriveAuth,
  isDriveFolder,
  isReadableTextItem,
  listDriveFolders,
  listFilesInFolder,
  moveFileToProjectFolder,
  readDriveFileText,
  searchUnfiledDriveDocuments,
  signInWithGoogleDrive,
  signOutGoogleDrive,
  trashDriveFile,
} from '../services/googleDriveService';

interface DriveProjectVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGetSaveJson: () => string;
  onGetChronicleMarkdown: () => string;
  onImportSaveJson: (jsonText: string) => boolean;
}

interface PendingConfirmation {
  title: string;
  description: string;
  confirmLabel: string;
  tone: 'primary' | 'danger';
  execute: () => Promise<void>;
}

const SELECTED_FOLDER_STORAGE_KEY = 'macfarlanes_lantern_drive_project_folder_v1';

function formatModifiedDate(iso?: string): string {
  if (!iso) return 'Unknown date';
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}

export const DriveProjectVaultModal: React.FC<DriveProjectVaultModalProps> = ({
  isOpen,
  onClose,
  onGetSaveJson,
  onGetChronicleMarkdown,
  onImportSaveJson,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useAccessibleDialog(isOpen, onClose, closeBtnRef);

  const [user, setUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [folders, setFolders] = useState<DriveItem[]>([]);
  const [folderSearch, setFolderSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState<{ id: string; name: string } | null>(() => {
    try {
      const saved = window.localStorage.getItem(SELECTED_FOLDER_STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved) as { id?: string; name?: string };
      if (parsed.id && parsed.name) {
        return { id: parsed.id, name: parsed.name };
      }
      return null;
    } catch {
      return null;
    }
  });
  const [folderTrail, setFolderTrail] = useState<{ id: string; name: string }[]>([]);

  const [files, setFiles] = useState<DriveItem[]>([]);
  const [fileSearch, setFileSearch] = useState('');
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Create Folder / Create Note / Organize Existing Docs state
  const [newFolderName, setNewFolderName] = useState("MacFarlane's Lantern Project");
  const [newSubfolderName, setNewSubfolderName] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [editingFile, setEditingFile] = useState<DriveItem | null>(null);

  const [previewItem, setPreviewItem] = useState<DriveItem | null>(null);
  const [previewText, setPreviewText] = useState<string>('');

  const [organizeQuery, setOrganizeQuery] = useState('');
  const [unfiledResults, setUnfiledResults] = useState<DriveItem[]>([]);
  const [showOrganizer, setShowOrganizer] = useState(false);

  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirmation | null>(null);

  const currentFolder =
    folderTrail.length > 0 ? folderTrail[folderTrail.length - 1] : selectedProject;

  // Listen to Firebase Auth state (clears cached token automatically on sign-out)
  useEffect(() => {
    const unsubscribe = initDriveAuth(
      (authedUser) => {
        setUser(authedUser);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
      }
    );
    return unsubscribe;
  }, []);

  const handleApiError = useCallback((err: unknown) => {
    const msg = err instanceof Error ? err.message : 'Google Drive operation failed.';
    if (msg === 'NOT_AUTHENTICATED' || msg === 'TOKEN_EXPIRED') {
      setNeedsAuth(true);
      setErrorMessage('Your Google Drive session expired. Sign in again to continue.');
      return;
    }
    setErrorMessage(msg);
  }, []);

  const loadFolders = useCallback(
    async (query = folderSearch) => {
      setBusy(true);
      setErrorMessage('');
      try {
        const list = await listDriveFolders(query);
        setFolders(list);
      } catch (err) {
        handleApiError(err);
      } finally {
        setBusy(false);
      }
    },
    [folderSearch, handleApiError]
  );

  const loadCurrentFolderFiles = useCallback(
    async (folderId: string, query = fileSearch) => {
      setBusy(true);
      setErrorMessage('');
      try {
        const list = await listFilesInFolder(folderId, query);
        setFiles(list);
      } catch (err) {
        handleApiError(err);
      } finally {
        setBusy(false);
      }
    },
    [fileSearch, handleApiError]
  );

  useEffect(() => {
    if (!isOpen || needsAuth) return;
    if (currentFolder) {
      void loadCurrentFolderFiles(currentFolder.id, '');
    } else {
      void loadFolders('');
    }
  }, [isOpen, needsAuth, currentFolder, loadCurrentFolderFiles, loadFolders]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const res = await signInWithGoogleDrive();
      setUser(res.user);
      setNeedsAuth(false);
      setStatusMessage(`Connected to Google Drive as ${res.user.email || res.user.displayName || 'your account'}.`);
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutGoogleDrive();
    setUser(null);
    setNeedsAuth(true);
    setFiles([]);
    setFolders([]);
    setPreviewItem(null);
    setPreviewText('');
    setPendingConfirm(null);
    setStatusMessage('Signed out of Google Drive. Offline local saves remain intact.');
  };

  const handleSelectProjectFolder = (folder: { id: string; name: string }) => {
    setSelectedProject(folder);
    setFolderTrail([folder]);
    setPreviewItem(null);
    setPreviewText('');
    setFileSearch('');
    try {
      window.localStorage.setItem(SELECTED_FOLDER_STORAGE_KEY, JSON.stringify(folder));
    } catch {
      // Ignore storage quota error
    }
    setStatusMessage(`Active Project Folder set to "${folder.name}".`);
  };

  const handleChangeProjectFolder = () => {
    setSelectedProject(null);
    setFolderTrail([]);
    setFiles([]);
    setPreviewItem(null);
    setPreviewText('');
    setShowOrganizer(false);
    try {
      window.localStorage.removeItem(SELECTED_FOLDER_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    void loadFolders('');
  };

  const requestCreateRootProjectFolder = () => {
    const cleanName = newFolderName.trim();
    if (!cleanName) {
      setErrorMessage('Enter a name for your Google Drive project folder.');
      return;
    }
    setPendingConfirm({
      title: `Create Google Drive folder "${cleanName}"?`,
      description: `This creates a new top-level folder named "${cleanName}" in your Google Drive to keep all your MacFarlane's Lantern saves, lore notes, and project documents organized together.`,
      confirmLabel: 'Create Project Folder',
      tone: 'primary',
      execute: async () => {
        const created = await createDriveFolder(cleanName);
        handleSelectProjectFolder({ id: created.id, name: created.name });
        setStatusMessage(`Created and selected project folder "${created.name}".`);
      },
    });
  };

  const requestCreateSubfolder = () => {
    if (!currentFolder) return;
    const cleanName = newSubfolderName.trim();
    if (!cleanName) {
      setErrorMessage('Enter a subfolder name first (for example: Saves, Lore, or Art).');
      return;
    }
    setPendingConfirm({
      title: `Create subfolder "${cleanName}" inside "${currentFolder.name}"?`,
      description: `This adds a new organizing folder inside "${currentFolder.name}" in Google Drive.`,
      confirmLabel: 'Create Subfolder',
      tone: 'primary',
      execute: async () => {
        await createDriveFolder(cleanName, currentFolder.id);
        setNewSubfolderName('');
        await loadCurrentFolderFiles(currentFolder.id, fileSearch);
        setStatusMessage(`Created subfolder "${cleanName}" inside "${currentFolder.name}".`);
      },
    });
  };

  const requestSyncSaveToDrive = () => {
    if (!currentFolder) return;
    const saveFileName = 'macfarlanes-lantern-save.json';
    const existing = files.find((f) => f.name === saveFileName && !isDriveFolder(f));
    setPendingConfirm({
      title: existing
        ? `Overwrite "${saveFileName}" in "${currentFolder.name}"?`
        : `Upload "${saveFileName}" to "${currentFolder.name}"?`,
      description: existing
        ? `This will update the existing save file "${saveFileName}" inside "${currentFolder.name}" with your current party, inventory, room progress, and accessibility settings.`
        : `This will create "${saveFileName}" inside "${currentFolder.name}" containing your current game save snapshot.`,
      confirmLabel: existing ? 'Confirm Overwrite Save' : 'Upload Save Snapshot',
      tone: 'primary',
      execute: async () => {
        const json = onGetSaveJson();
        await createOrUpdateDriveTextFile({
          fileName: saveFileName,
          content: json,
          mimeType: 'application/json',
          folderId: currentFolder.id,
          existingFileId: existing?.id,
        });
        await loadCurrentFolderFiles(currentFolder.id, fileSearch);
        setStatusMessage(
          existing
            ? `Updated "${saveFileName}" inside "${currentFolder.name}".`
            : `Saved "${saveFileName}" inside "${currentFolder.name}".`
        );
      },
    });
  };

  const requestSyncChronicleToDrive = () => {
    if (!currentFolder) return;
    const docName = 'MacFarlanes-Lantern-Chronicle.md';
    const existing = files.find((f) => f.name === docName && !isDriveFolder(f));
    setPendingConfirm({
      title: existing
        ? `Update "${docName}" in "${currentFolder.name}"?`
        : `Export "${docName}" to "${currentFolder.name}"?`,
      description: existing
        ? `This will update "${docName}" in "${currentFolder.name}" with your latest Quest Ledger milestones, unlocked Highland lore, and Field Log transcript.`
        : `This will create a Markdown document "${docName}" in "${currentFolder.name}" containing your Quest Ledger, unlocked Highland lore, and Field Log.`,
      confirmLabel: existing ? 'Confirm Update Chronicle' : 'Export Chronicle',
      tone: 'primary',
      execute: async () => {
        const markdown = onGetChronicleMarkdown();
        await createOrUpdateDriveTextFile({
          fileName: docName,
          content: markdown,
          mimeType: 'text/markdown',
          folderId: currentFolder.id,
          existingFileId: existing?.id,
        });
        await loadCurrentFolderFiles(currentFolder.id, fileSearch);
        setStatusMessage(`Synced "${docName}" to "${currentFolder.name}".`);
      },
    });
  };

  const requestSaveNoteDocument = () => {
    if (!currentFolder) return;
    const rawTitle = noteTitle.trim();
    if (!rawTitle) {
      setErrorMessage('Provide a document title before saving to Google Drive.');
      return;
    }
    const finalName = rawTitle.includes('.') ? rawTitle : `${rawTitle}.md`;
    const existing =
      editingFile || files.find((f) => f.name.toLowerCase() === finalName.toLowerCase() && !isDriveFolder(f));

    setPendingConfirm({
      title: existing
        ? `Update document "${finalName}" in "${currentFolder.name}"?`
        : `Create document "${finalName}" in "${currentFolder.name}"?`,
      description: existing
        ? `This will overwrite the contents of "${finalName}" in Google Drive with your edited text.`
        : `This will create a new Markdown document named "${finalName}" inside "${currentFolder.name}".`,
      confirmLabel: existing ? 'Confirm Update Document' : 'Create Document',
      tone: 'primary',
      execute: async () => {
        const saved = await createOrUpdateDriveTextFile({
          fileName: finalName,
          content: noteBody,
          mimeType: finalName.endsWith('.json') ? 'application/json' : 'text/markdown',
          folderId: currentFolder.id,
          existingFileId: existing?.id,
        });
        setEditingFile(null);
        setNoteTitle('');
        setNoteBody('');
        await loadCurrentFolderFiles(currentFolder.id, fileSearch);
        setStatusMessage(`Saved document "${saved.name}" in "${currentFolder.name}".`);
      },
    });
  };

  const handleOpenItem = async (item: DriveItem) => {
    setErrorMessage('');
    if (isDriveFolder(item)) {
      setFolderTrail((prev) => [...prev, { id: item.id, name: item.name }]);
      setPreviewItem(null);
      setPreviewText('');
      return;
    }
    if (!isReadableTextItem(item)) {
      setPreviewItem(item);
      setPreviewText(
        'This file is a binary or rich Google Workspace asset. Use the "Open in Google Drive" link below to view it directly.'
      );
      return;
    }
    setBusy(true);
    try {
      const text = await readDriveFileText(item);
      setPreviewItem(item);
      setPreviewText(text);
    } catch (err) {
      handleApiError(err);
    } finally {
      setBusy(false);
    }
  };

  const handleLoadPreviewedSave = () => {
    if (!previewItem || !previewText) return;
    setPendingConfirm({
      title: `Restore game state from "${previewItem.name}"?`,
      description:
        'This will replace your current local session in MacFarlane’s Lantern with the party, room progress, and inventory saved inside this Google Drive file.',
      confirmLabel: 'Restore Game Save',
      tone: 'primary',
      execute: async () => {
        const ok = onImportSaveJson(previewText);
        if (!ok) {
          throw new Error('This file is not a valid MacFarlane’s Lantern save JSON snapshot.');
        }
        setStatusMessage(`Restored game state from "${previewItem.name}".`);
      },
    });
  };

  const requestTrashItem = (item: DriveItem) => {
    setPendingConfirm({
      title: `Move "${item.name}" to Google Drive Trash?`,
      description: `Are you sure you want to move "${item.name}" to Trash in your Google Drive? You can recover trashed items from Google Drive Trash for 30 days.`,
      confirmLabel: 'Move to Trash',
      tone: 'danger',
      execute: async () => {
        await trashDriveFile(item.id);
        if (previewItem?.id === item.id) {
          setPreviewItem(null);
          setPreviewText('');
        }
        if (currentFolder) {
          await loadCurrentFolderFiles(currentFolder.id, fileSearch);
        }
        setStatusMessage(`Moved "${item.name}" to Google Drive Trash.`);
      },
    });
  };

  const handleSearchUnfiled = async () => {
    if (!currentFolder) return;
    setBusy(true);
    setErrorMessage('');
    try {
      const results = await searchUnfiledDriveDocuments(currentFolder.id, organizeQuery);
      setUnfiledResults(results);
    } catch (err) {
      handleApiError(err);
    } finally {
      setBusy(false);
    }
  };

  const requestMoveIntoProject = (item: DriveItem) => {
    if (!currentFolder) return;
    setPendingConfirm({
      title: `Move "${item.name}" into "${currentFolder.name}"?`,
      description: `This reorganizes "${item.name}" from its previous Drive folder into "${currentFolder.name}" so all your project documents stay together.`,
      confirmLabel: 'Confirm Move File',
      tone: 'primary',
      execute: async () => {
        await moveFileToProjectFolder(item, currentFolder.id);
        setUnfiledResults((prev) => prev.filter((f) => f.id !== item.id));
        await loadCurrentFolderFiles(currentFolder.id, fileSearch);
        setStatusMessage(`Moved "${item.name}" into "${currentFolder.name}".`);
      },
    });
  };

  const runConfirmedAction = async () => {
    if (!pendingConfirm) return;
    const action = pendingConfirm;
    setPendingConfirm(null);
    setBusy(true);
    setErrorMessage('');
    try {
      await action.execute();
    } catch (err) {
      handleApiError(err);
    } finally {
      setBusy(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drive-vault-title"
      aria-describedby="drive-vault-desc"
    >
      <div
        ref={dialogRef}
        className="theme-surface w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-xl p-5 sm:p-6 flex flex-col gap-5"
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="min-w-0 flex-1">
            <h2
              id="drive-vault-title"
              className="font-display text-2xl sm:text-3xl font-bold inline-flex items-center gap-2.5"
            >
              <HardDrive className="w-6 h-6 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Google Drive Project Vault</span>
            </h2>
            <p id="drive-vault-desc" className="text-sm text-[var(--text-secondary)] mt-1">
              Keep your MacFarlane&apos;s Lantern saves, Highland lore notes, and design documents organized inside one Google Drive project folder.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary inline-flex items-center gap-1.5 text-sm cursor-pointer shrink-0"
            aria-label="Close Google Drive Project Vault"
          >
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        {/* Live Status & Error Announcements */}
        <div aria-live="polite" className="flex flex-col gap-2">
          {statusMessage && (
            <div
              role="status"
              className="rounded-lg p-3 text-sm border border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)] flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}
          {errorMessage && (
            <div
              role="alert"
              className="rounded-lg p-3 text-sm border border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)] flex items-start gap-2"
            >
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Mandatory Explicit Confirmation Gate for All Mutating/Destructive Drive Operations */}
        {pendingConfirm && (
          <section
            role="alertdialog"
            aria-labelledby="drive-confirm-title"
            aria-describedby="drive-confirm-desc"
            className={`rounded-xl p-4 sm:p-5 border-2 flex flex-col gap-3 ${
              pendingConfirm.tone === 'danger'
                ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                : 'border-[var(--accent-primary)] theme-surface-elevated'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h3 id="drive-confirm-title" className="font-display text-lg font-bold">
                  {pendingConfirm.title}
                </h3>
                <p id="drive-confirm-desc" className="text-sm mt-1">
                  {pendingConfirm.description}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={runConfirmedAction}
                disabled={busy}
                className={`min-touch px-5 py-2.5 rounded-lg text-sm font-bold cursor-pointer ${
                  pendingConfirm.tone === 'danger'
                    ? 'bg-red-700 text-white border-2 border-red-400 hover:bg-red-600'
                    : 'theme-btn-primary'
                }`}
              >
                {pendingConfirm.confirmLabel}
              </button>
              <button
                type="button"
                onClick={() => setPendingConfirm(null)}
                className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-sm cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </section>
        )}

        {/* Authentication Gate with Official "Sign in with Google" Button Style */}
        {needsAuth ? (
          <section className="theme-surface-elevated rounded-xl p-5 sm:p-6 flex flex-col items-start gap-4">
            <h3 className="font-display text-xl font-bold">Connect Your Google Drive</h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
              Sign in with Google to pick your existing project folder or create a new one. Your access token is held strictly in memory for this session and cleared whenever you sign out. Offline local saves always work without signing in.
            </p>
            <button
              type="button"
              onClick={handleSignIn}
              disabled={isSigningIn}
              className="min-touch inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-white text-[#1f1f1f] border border-[#747775] hover:bg-[#f2f4f8] font-semibold text-base shadow-sm cursor-pointer disabled:opacity-60"
            >
              <svg
                className="w-5 h-5 shrink-0"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
              <span>{isSigningIn ? 'Connecting to Google...' : 'Sign in with Google'}</span>
            </button>
          </section>
        ) : (
          <>
            {/* Signed-In Account Bar */}
            <div className="theme-surface-elevated rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm">
                <span className="text-[var(--text-muted)]">Connected Account: </span>
                <strong className="text-[var(--text-primary)]">
                  {user?.email || user?.displayName || 'Google Account'}
                </strong>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject && (
                  <button
                    type="button"
                    onClick={handleChangeProjectFolder}
                    className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs font-semibold cursor-pointer"
                  >
                    Switch Project Folder
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Step A: Pick or Create Project Folder */}
            {!currentFolder ? (
              <section className="flex flex-col gap-5">
                <div className="theme-surface-elevated rounded-xl p-4 flex flex-col gap-3">
                  <h3 className="font-display text-lg font-bold">
                    Option 1: Create a Dedicated Project Folder
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Create a fresh folder in Google Drive to hold all MacFarlane&apos;s Lantern saves, design docs, and chronicles.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <label htmlFor="new-project-folder-input" className="sr-only">
                      New project folder name
                    </label>
                    <input
                      id="new-project-folder-input"
                      type="text"
                      value={newFolderName}
                      onChange={(e) => setNewFolderName(e.target.value)}
                      placeholder="MacFarlane's Lantern Project"
                      className="min-touch flex-1 min-w-[200px] px-3.5 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    />
                    <button
                      type="button"
                      onClick={requestCreateRootProjectFolder}
                      disabled={busy}
                      className="min-touch px-4 py-2 rounded-lg theme-btn-primary text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <FolderPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Create Project Folder</span>
                    </button>
                  </div>
                </div>

                <div className="theme-surface-elevated rounded-xl p-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold">
                      Option 2: Choose an Existing Google Drive Folder
                    </h3>
                    <button
                      type="button"
                      onClick={() => void loadFolders(folderSearch)}
                      disabled={busy}
                      className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Refresh Folders</span>
                    </button>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void loadFolders(folderSearch);
                    }}
                    className="flex flex-wrap gap-2"
                  >
                    <label htmlFor="folder-search-input" className="sr-only">
                      Search existing Google Drive folders
                    </label>
                    <input
                      id="folder-search-input"
                      type="search"
                      value={folderSearch}
                      onChange={(e) => setFolderSearch(e.target.value)}
                      placeholder="Search your Drive folders by name..."
                      className="min-touch flex-1 min-w-[200px] px-3.5 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    />
                    <button
                      type="submit"
                      disabled={busy}
                      className="min-touch px-4 py-2 rounded-lg theme-btn-secondary text-sm inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Search</span>
                    </button>
                  </form>

                  {folders.length === 0 ? (
                    <p className="text-sm text-[var(--text-muted)]">
                      {busy ? 'Loading folders from Google Drive...' : 'No matching folders found yet.'}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {folders.map((folder) => (
                        <button
                          key={folder.id}
                          type="button"
                          onClick={() =>
                            handleSelectProjectFolder({ id: folder.id, name: folder.name })
                          }
                          className="min-touch p-3 rounded-lg theme-btn-secondary text-left flex flex-wrap items-center justify-between gap-2 cursor-pointer"
                        >
                          <span className="inline-flex items-start gap-2 min-w-0 flex-1 font-semibold text-sm">
                            <Folder className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                            <span>{folder.name}</span>
                          </span>
                          <span className="text-xs font-mono-tabular text-[var(--text-muted)] shrink-0">
                            {formatModifiedDate(folder.modifiedTime)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            ) : (
              /* Step B: Inside Selected Project Folder */
              <div className="flex flex-col gap-5">
                {/* Breadcrumb + Quick Game Sync Bar */}
                <section className="theme-surface-elevated rounded-xl p-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {folderTrail.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setFolderTrail((prev) => prev.slice(0, -1))}
                          className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs inline-flex items-center gap-1 cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Up Folder</span>
                        </button>
                      )}
                      <h3 className="font-display text-lg font-bold inline-flex items-center gap-2">
                        <Folder className="w-5 h-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{folderTrail.map((f) => f.name).join(' / ')}</span>
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => void loadCurrentFolderFiles(currentFolder.id, fileSearch)}
                      disabled={busy}
                      className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {/* Primary Project Sync Actions */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={requestSyncSaveToDrive}
                      disabled={busy}
                      className="min-touch px-4 py-2.5 rounded-lg theme-btn-primary text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <CloudUpload className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Sync Game Save (.json)</span>
                    </button>
                    <button
                      type="button"
                      onClick={requestSyncChronicleToDrive}
                      disabled={busy}
                      className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Export Quest &amp; Lore Chronicle (.md)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowOrganizer((v) => !v)}
                      aria-expanded={showOrganizer}
                      className="min-touch px-4 py-2.5 rounded-lg theme-btn-secondary text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <FolderInput className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Gather Scattered Drive Files</span>
                    </button>
                  </div>

                  {/* Create Subfolder Row */}
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
                    <label htmlFor="subfolder-name-input" className="sr-only">
                      New subfolder name
                    </label>
                    <input
                      id="subfolder-name-input"
                      type="text"
                      value={newSubfolderName}
                      onChange={(e) => setNewSubfolderName(e.target.value)}
                      placeholder="New subfolder (e.g. Saves, Lore, Art Notes)..."
                      className="min-touch flex-1 min-w-[200px] px-3 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
                    />
                    <button
                      type="button"
                      onClick={requestCreateSubfolder}
                      disabled={busy}
                      className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <FolderPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Add Subfolder</span>
                    </button>
                  </div>
                </section>

                {/* Organize Scattered Files into Project Folder */}
                {showOrganizer && (
                  <section className="theme-surface-elevated rounded-xl p-4 flex flex-col gap-3 border border-[var(--accent-primary)]">
                    <h4 className="font-display text-base font-bold">
                      Pull Existing Documents Into &ldquo;{currentFolder.name}&rdquo;
                    </h4>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        void handleSearchUnfiled();
                      }}
                      className="flex flex-wrap gap-2"
                    >
                      <label htmlFor="organize-search-input" className="sr-only">
                        Search other Drive files to move into this project folder
                      </label>
                      <input
                        id="organize-search-input"
                        type="search"
                        value={organizeQuery}
                        onChange={(e) => setOrganizeQuery(e.target.value)}
                        placeholder="Search your Drive for notes, docs, or saves to move here..."
                        className="min-touch flex-1 min-w-[200px] px-3 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                      />
                      <button
                        type="submit"
                        disabled={busy}
                        className="min-touch px-4 py-2 rounded-lg theme-btn-primary text-sm inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Find Files</span>
                      </button>
                    </form>
                    {unfiledResults.length > 0 && (
                      <div className="flex flex-col gap-2">
                        {unfiledResults.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-lg p-3 bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-semibold">{item.name}</div>
                              <div className="text-xs text-[var(--text-muted)]">
                                Modified {formatModifiedDate(item.modifiedTime)}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => requestMoveIntoProject(item)}
                              className="min-touch px-3.5 py-2 rounded-lg theme-btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <FolderInput className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Move Here</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {/* Files Inside Current Project Folder */}
                <section className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-bold">
                      Documents in Folder ({files.length})
                    </h4>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        void loadCurrentFolderFiles(currentFolder.id, fileSearch);
                      }}
                      className="flex flex-wrap items-center gap-2"
                    >
                      <label htmlFor="folder-file-filter" className="sr-only">
                        Filter documents in this folder
                      </label>
                      <input
                        id="folder-file-filter"
                        type="search"
                        value={fileSearch}
                        onChange={(e) => setFileSearch(e.target.value)}
                        placeholder="Filter this folder..."
                        className="min-touch px-3 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)]"
                      />
                      <button
                        type="submit"
                        disabled={busy}
                        className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs font-semibold cursor-pointer"
                      >
                        Filter
                      </button>
                    </form>
                  </div>

                  {files.length === 0 ? (
                    <p className="text-sm text-[var(--text-muted)] theme-surface-elevated rounded-lg p-4">
                      {busy
                        ? 'Loading project documents...'
                        : 'This folder is empty. Use the buttons above to sync your game save, export your chronicle, or create a new project note below.'}
                    </p>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {files.map((item) => {
                        const folder = isDriveFolder(item);
                        const safeLink = getSafeHttpsUrl(item.webViewLink);
                        return (
                          <div
                            key={item.id}
                            className="theme-surface-elevated rounded-lg p-3 flex flex-wrap items-center justify-between gap-2"
                          >
                            <button
                              type="button"
                              onClick={() => void handleOpenItem(item)}
                              className="min-touch flex-1 min-w-[200px] text-left flex items-start gap-2.5 cursor-pointer"
                            >
                              {folder ? (
                                <Folder
                                  className="w-5 h-5 mt-0.5 shrink-0 text-[var(--accent-primary)]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <FileText
                                  className="w-5 h-5 mt-0.5 shrink-0 text-[var(--accent-secondary)]"
                                  aria-hidden="true"
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-[var(--text-primary)]">
                                  {item.name}
                                </div>
                                <div className="text-xs text-[var(--text-muted)]">
                                  {folder ? 'Folder' : 'Document'} · Updated{' '}
                                  {formatModifiedDate(item.modifiedTime)}
                                </div>
                              </div>
                            </button>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {safeLink && (
                                <a
                                  href={safeLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs font-semibold inline-flex items-center gap-1"
                                >
                                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>Drive</span>
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => requestTrashItem(item)}
                                aria-label={`Move ${item.name} to Google Drive Trash`}
                                className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>Trash</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Document Preview & Restore Save Panel */}
                {previewItem && (
                  <section className="theme-surface-elevated rounded-xl p-4 flex flex-col gap-3 border border-[var(--border-strong)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-bold">
                        Preview: {previewItem.name}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2">
                        {previewItem.name.endsWith('.json') && (
                          <button
                            type="button"
                            onClick={handleLoadPreviewedSave}
                            className="min-touch px-3.5 py-1.5 rounded-lg theme-btn-primary text-xs font-semibold cursor-pointer"
                          >
                            Load This Game Save
                          </button>
                        )}
                        {isReadableTextItem(previewItem) &&
                          previewItem.mimeType !== 'application/vnd.google-apps.document' && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingFile(previewItem);
                                setNoteTitle(previewItem.name);
                                setNoteBody(previewText);
                              }}
                              className="min-touch px-3.5 py-1.5 rounded-lg theme-btn-secondary text-xs font-semibold cursor-pointer"
                            >
                              Edit in Composer Below
                            </button>
                          )}
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewItem(null);
                            setPreviewText('');
                          }}
                          className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs cursor-pointer"
                        >
                          Close Preview
                        </button>
                      </div>
                    </div>
                    <pre className="max-h-64 overflow-auto rounded-lg bg-[var(--bg-canvas)] p-3 text-xs font-mono-tabular whitespace-pre-wrap text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                      {previewText}
                    </pre>
                  </section>
                )}

                {/* Project Note / Markdown Document Composer */}
                <section className="theme-surface-elevated rounded-xl p-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-bold inline-flex items-center gap-2">
                      <FilePlus2 className="w-5 h-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>
                        {editingFile
                          ? `Edit Project Document: ${editingFile.name}`
                          : 'Create Project Note (.md)'}
                      </span>
                    </h4>
                    {editingFile && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingFile(null);
                          setNoteTitle('');
                          setNoteBody('');
                        }}
                        className="min-touch px-3 py-1.5 rounded-lg theme-btn-secondary text-xs cursor-pointer"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="project-note-title" className="text-xs font-semibold text-[var(--text-secondary)]">
                      Document File Name
                    </label>
                    <input
                      id="project-note-title"
                      type="text"
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      placeholder="e.g. Island-I-Vow-Design-Notes.md"
                      className="min-touch px-3.5 py-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="project-note-body" className="text-xs font-semibold text-[var(--text-secondary)]">
                      Document Content
                    </label>
                    <textarea
                      id="project-note-body"
                      rows={5}
                      value={noteBody}
                      onChange={(e) => setNoteBody(e.target.value)}
                      placeholder="Write your MacFarlane's Lantern lore notes, puzzle ideas, or project log..."
                      className="px-3.5 py-2.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)]"
                    />
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={requestSaveNoteDocument}
                      disabled={busy}
                      className="min-touch px-5 py-2.5 rounded-lg theme-btn-primary text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <CloudUpload className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{editingFile ? 'Update Document in Drive' : 'Save Note to Project Folder'}</span>
                    </button>
                  </div>
                </section>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
