import { getTranslations } from '../i18n/translations';
import { CoreFileKey, FileNode, Locale } from './types';

export const NG_PLUS_PASSWORDS = ['AMIGO98', 'LAB1998', 'VERA98', 'PIPO98'];

const CLONE_TEMPLATES: Record<Locale, { name: string; icon: 'clone' }[]> = {
  es: [
    { name: 'corazon_falso.dll', icon: 'clone' },
    { name: 'NO_ME_DEJES.txt', icon: 'clone' },
    { name: 'memoria_copia.sys', icon: 'clone' },
    { name: 'QUEDATE_CONMIGO.exe', icon: 'clone' },
    { name: 'PIPO_TE_QUIERE.dat', icon: 'clone' },
    { name: 'soledad_0x98.dll', icon: 'clone' },
  ],
  en: [
    { name: 'fake_heart.dll', icon: 'clone' },
    { name: 'DONT_LEAVE_ME.txt', icon: 'clone' },
    { name: 'memory_copy.sys', icon: 'clone' },
    { name: 'STAY_WITH_ME.exe', icon: 'clone' },
    { name: 'PIPO_LOVES_YOU.dat', icon: 'clone' },
    { name: 'loneliness_0x98.dll', icon: 'clone' },
  ],
  'pt-BR': [
    { name: 'coracao_falso.dll', icon: 'clone' },
    { name: 'NAO_ME_DEIXE.txt', icon: 'clone' },
    { name: 'memoria_copia.sys', icon: 'clone' },
    { name: 'FICA_COMIGO.exe', icon: 'clone' },
    { name: 'PIPO_TE_AMA.dat', icon: 'clone' },
    { name: 'solidao_0x98.dll', icon: 'clone' },
  ],
};

function createInitialNodes(locale: Locale, password: string): FileNode[] {
  const fsText = getTranslations(locale).fs;
  const notesText = fsText.notas(password);

  return [
    // Root folders
    {
      id: 'folder_desktop',
      name: 'Escritorio',
      path: 'C:\\Escritorio',
      parentPath: 'C:\\',
      type: 'folder',
      icon: 'folder',
      sizeKB: 0,
    },
    {
      id: 'folder_docs',
      name: 'Mis Documentos',
      corruptedName: 'NO_ENTRES_AQUI',
      path: 'C:\\Mis Documentos',
      parentPath: 'C:\\',
      type: 'folder',
      icon: 'folder',
      sizeKB: 0,
    },
    {
      id: 'folder_fotos',
      name: 'Fotos',
      corruptedName: 'RECUERDOS_1998',
      path: 'C:\\Mis Documentos\\Fotos',
      parentPath: 'C:\\Mis Documentos',
      type: 'folder',
      icon: 'folder',
      sizeKB: 0,
    },
    {
      id: 'folder_respaldo',
      name: 'Respaldo',
      corruptedName: 'MIS_LATIDOS',
      path: 'C:\\Mis Documentos\\Respaldo',
      parentPath: 'C:\\Mis Documentos',
      type: 'folder',
      icon: 'folder',
      sizeKB: 0,
    },
    {
      id: 'folder_sistema',
      name: 'Sistema',
      corruptedName: 'PROHIBIDO',
      path: 'C:\\Sistema',
      parentPath: 'C:\\',
      type: 'folder',
      icon: 'folder_locked',
      sizeKB: 0,
      locked: true,
    },

    // Desktop files
    {
      id: 'file_pipo_installer',
      name: 'PIPO_INSTALLER.exe',
      corruptedName: 'PIPO_ES_ETERNO.exe',
      path: 'C:\\Escritorio\\PIPO_INSTALLER.exe',
      parentPath: 'C:\\Escritorio',
      type: 'executable',
      icon: 'pipo',
      sizeKB: 640,
      desktopPos: { col: 0, row: 0 },
    },
    {
      id: 'file_leeme',
      name: 'LEEME.txt',
      corruptedName: 'IGNORAME.txt',
      path: 'C:\\Escritorio\\LEEME.txt',
      parentPath: 'C:\\Escritorio',
      type: 'text',
      icon: 'notepad',
      sizeKB: 2,
      content: fsText.leeme,
      originalContent: fsText.leeme,
      desktopPos: { col: 0, row: 4 },
    },

    // Mis Documentos files
    {
      id: 'file_diario',
      name: 'diario_tecnico.txt',
      corruptedName: 'MENTIRAS.txt',
      path: 'C:\\Mis Documentos\\diario_tecnico.txt',
      parentPath: 'C:\\Mis Documentos',
      type: 'text',
      icon: 'notepad',
      sizeKB: 4,
      content: fsText.diario,
      originalContent: fsText.diario,
    },
    {
      id: 'file_notas',
      name: 'notas_viejas.txt',
      corruptedName: 'NO_LEAS_ESTO.txt',
      path: 'C:\\Mis Documentos\\notas_viejas.txt',
      parentPath: 'C:\\Mis Documentos',
      type: 'text',
      icon: 'notepad',
      sizeKB: 3,
      content: notesText,
      originalContent: notesText,
    },
    {
      id: 'file_abrazo',
      name: 'abrazo.txt',
      corruptedName: 'ABRAZAME.txt',
      path: 'C:\\Mis Documentos\\abrazo.txt',
      parentPath: 'C:\\Mis Documentos',
      type: 'secret',
      icon: 'heart',
      sizeKB: 1,
      content: fsText.abrazo,
      originalContent: fsText.abrazo,
    },

    // Mis Documentos\Fotos (Real generated 1998 images + easter egg text)
    {
      id: 'img_verano',
      name: 'verano_1998.png',
      corruptedName: 'SOLO_TU_Y_YO.png',
      path: 'C:\\Mis Documentos\\Fotos\\verano_1998.png',
      parentPath: 'C:\\Mis Documentos\\Fotos',
      type: 'image',
      icon: 'image',
      sizeKB: 412,
      imageUrl: './photos/verano_1998.png',
    },
    {
      id: 'img_escritorio',
      name: 'martin_escritorio_1998.png',
      path: 'C:\\Mis Documentos\\Fotos\\martin_escritorio_1998.png',
      parentPath: 'C:\\Mis Documentos\\Fotos',
      type: 'image',
      icon: 'image',
      sizeKB: 388,
      imageUrl: './photos/martin_escritorio_1998.png',
    },
    {
      id: 'img_diagrama',
      name: 'lab98_diagrama.png',
      corruptedName: 'NO_MIRAR.png',
      path: 'C:\\Mis Documentos\\Fotos\\lab98_diagrama.png',
      parentPath: 'C:\\Mis Documentos\\Fotos',
      type: 'image',
      icon: 'image',
      sizeKB: 356,
      imageUrl: './photos/lab98_diagrama.png',
      secretRevealCode: 'LAB98-REPAIR',
    },
    {
      id: 'img_dibujo',
      name: 'pipo_dibujo.png',
      path: 'C:\\Mis Documentos\\Fotos\\pipo_dibujo.png',
      parentPath: 'C:\\Mis Documentos\\Fotos',
      type: 'image',
      icon: 'image',
      sizeKB: 194,
      imageUrl: './photos/pipo_dibujo.png',
    },
    {
      id: 'file_chiste',
      name: 'chiste_1998.txt',
      path: 'C:\\Mis Documentos\\Fotos\\chiste_1998.txt',
      parentPath: 'C:\\Mis Documentos\\Fotos',
      type: 'text',
      icon: 'notepad',
      sizeKB: 1,
      content: fsText.chiste,
      originalContent: fsText.chiste,
    },

    // Mis Documentos\Respaldo
    {
      id: 'core_corazon',
      name: 'corazon.dll',
      corruptedName: 'MI_CORAZON.dll',
      path: 'C:\\Mis Documentos\\Respaldo\\corazon.dll',
      parentPath: 'C:\\Mis Documentos\\Respaldo',
      type: 'core',
      coreKey: 'corazon',
      icon: 'dll',
      sizeKB: 128,
    },

    // C:\Sistema (Locked until activePassword)
    {
      id: 'core_memoria',
      name: 'memoria.sys',
      corruptedName: 'MIS_RECUERDOS.sys',
      path: 'C:\\Sistema\\memoria.sys',
      parentPath: 'C:\\Sistema',
      type: 'core',
      coreKey: 'memoria',
      icon: 'sys',
      sizeKB: 256,
    },
    {
      id: 'core_voz',
      name: 'voz.dat',
      corruptedName: 'NO_ME_CALLES.dat',
      path: 'C:\\Sistema\\voz.dat',
      parentPath: 'C:\\Sistema',
      type: 'core',
      coreKey: 'voz',
      icon: 'dat',
      sizeKB: 512,
      inUseByPipo: true,
    },
    {
      id: 'file_parche',
      name: 'parche_lab98.dat',
      path: 'C:\\Sistema\\parche_lab98.dat',
      parentPath: 'C:\\Sistema',
      type: 'patch',
      icon: 'patch',
      sizeKB: 64,
      content: fsText.patchInfo,
      originalContent: fsText.patchInfo,
    },
    {
      id: 'file_config_pipo',
      name: 'config_pipo.ini',
      path: 'C:\\Sistema\\config_pipo.ini',
      parentPath: 'C:\\Sistema',
      type: 'text',
      icon: 'notepad',
      sizeKB: 2,
      content: fsText.configPipo,
      originalContent: fsText.configPipo,
    },
    {
      id: 'file_log_errores',
      name: 'registro_errores.log',
      path: 'C:\\Sistema\\registro_errores.log',
      parentPath: 'C:\\Sistema',
      type: 'text',
      icon: 'notepad',
      sizeKB: 6,
      content: fsText.logErrores,
      originalContent: fsText.logErrores,
    },

    // A:\ Floppy Drive
    {
      id: 'file_floppy_guide',
      name: 'INSTRUCCIONES_A.txt',
      path: 'A:\\INSTRUCCIONES_A.txt',
      parentPath: 'A:\\',
      type: 'text',
      icon: 'notepad',
      sizeKB: 1,
      content: fsText.floppyGuide,
      originalContent: fsText.floppyGuide,
    },
  ];
}

export class VirtualFileSystem {
  private nodes: FileNode[] = [];
  private listeners = new Set<() => void>();
  private cloneCounter = 0;
  private locale: Locale = 'es';
  private activePassword = 'AMIGO98';

  constructor() {
    this.reset();
  }

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn());
  }

  public setPassword(pw: string): void {
    this.activePassword = pw;
    const notas = this.nodes.find((n) => n.id === 'file_notas');
    if (notas) {
      const updated = getTranslations(this.locale).fs.notas(pw);
      const unedited = notas.content === notas.originalContent;
      notas.originalContent = updated;
      if (unedited) notas.content = updated;
      this.emit();
    }
  }

  public getPassword(): string {
    return this.activePassword;
  }

  public setLocale(locale: Locale): void {
    if (this.locale === locale) return;
    this.locale = locale;
    const fsText = getTranslations(locale).fs;
    const textMap: Record<string, string> = {
      file_leeme: fsText.leeme,
      file_diario: fsText.diario,
      file_notas: fsText.notas(this.activePassword),
      file_abrazo: fsText.abrazo,
      file_config_pipo: fsText.configPipo,
      file_log_errores: fsText.logErrores,
      file_chiste: fsText.chiste,
      file_floppy_guide: fsText.floppyGuide,
      file_parche: fsText.patchInfo,
    };

    this.nodes = this.nodes.map((n) => {
      if (textMap[n.id]) {
        const wasUnedited = n.content === n.originalContent;
        return {
          ...n,
          originalContent: textMap[n.id],
          content: wasUnedited ? textMap[n.id] : n.content,
        };
      }
      if (n.type === 'clone') {
        return {
          ...n,
          content: fsText.cloneContent,
          originalContent: fsText.cloneOriginal,
        };
      }
      return n;
    });
    this.emit();
  }

  public reset(password = this.activePassword): void {
    this.activePassword = password;
    this.nodes = createInitialNodes(this.locale, password);
    this.cloneCounter = 0;
    this.emit();
  }

  public getAllNodes(): FileNode[] {
    return this.nodes;
  }

  public getNodeById(id: string): FileNode | undefined {
    return this.nodes.find((n) => n.id === id);
  }

  public getNodeByPath(path: string): FileNode | undefined {
    const normalized = path.trim().toLowerCase();
    return this.nodes.find((n) => n.path.toLowerCase() === normalized);
  }

  public getFolderContents(folderPath: string): FileNode[] {
    const normalized = folderPath.trim().toLowerCase();
    return this.nodes.filter(
      (n) => !n.deleted && n.parentPath.toLowerCase() === normalized
    );
  }

  public getDesktopClones(): FileNode[] {
    return this.nodes.filter(
      (n) =>
        !n.deleted &&
        n.type === 'clone' &&
        n.parentPath.toLowerCase() === 'c:\\escritorio'
    );
  }

  public getActiveClonesCount(): number {
    return this.nodes.filter((n) => !n.deleted && n.type === 'clone').length;
  }

  public getRecycleBinItems(): FileNode[] {
    return this.nodes.filter((n) => Boolean(n.deleted));
  }

  public isSystemUnlocked(): boolean {
    const sys = this.nodes.find((n) => n.id === 'folder_sistema');
    return Boolean(sys && !sys.locked);
  }

  public unlockSystemFolder(password: string): boolean {
    const candidate = password.trim().toUpperCase();
    const matchesActive = candidate === this.activePassword.toUpperCase();
    const matchesEnglishAlias =
      this.activePassword === 'AMIGO98' && candidate === 'FRIEND98';
    if (!matchesActive && !matchesEnglishAlias) {
      return false;
    }
    const sys = this.nodes.find((n) => n.id === 'folder_sistema');
    if (sys) {
      sys.locked = false;
      sys.icon = 'folder';
      this.emit();
    }
    return true;
  }

  public spawnClone(targetFolder = 'C:\\Escritorio'): FileNode | null {
    if (this.getActiveClonesCount() >= 6) return null;

    const list = CLONE_TEMPLATES[this.locale] ?? CLONE_TEMPLATES.es;
    const template = list[this.cloneCounter % list.length];
    const fsText = getTranslations(this.locale).fs;
    this.cloneCounter += 1;
    const suffix = this.cloneCounter > list.length ? `_${this.cloneCounter}` : '';
    const dotIdx = template.name.lastIndexOf('.');
    const uniqueName =
      dotIdx > 0
        ? `${template.name.slice(0, dotIdx)}${suffix}${template.name.slice(dotIdx)}`
        : `${template.name}${suffix}`;

    const clone: FileNode = {
      id: `clone_${Date.now()}_${this.cloneCounter}`,
      name: uniqueName,
      corruptedName: uniqueName,
      path: `${targetFolder}\\${uniqueName}`,
      parentPath: targetFolder,
      type: 'clone',
      icon: template.icon,
      sizeKB: 66 + (this.cloneCounter % 5) * 11,
      content: fsText.cloneContent,
      originalContent: fsText.cloneOriginal,
    };

    this.nodes = [...this.nodes, clone];
    this.emit();
    return clone;
  }

  public deleteNode(
    id: string,
    options?: { viaCmd?: boolean; isFrozen?: boolean }
  ): {
    ok: boolean;
    reason?: string;
    node?: FileNode;
    wasClone?: boolean;
    coreKey?: CoreFileKey;
  } {
    const fsText = getTranslations(this.locale).fs;
    const node = this.nodes.find((n) => n.id === id);
    if (!node || node.deleted) {
      return { ok: false, reason: fsText.errNotFound };
    }

    if (node.type === 'folder') {
      return { ok: false, reason: fsText.errFolder };
    }

    if (node.id === 'file_pipo_installer') {
      return { ok: false, reason: fsText.errInstaller };
    }

    if (node.parentPath === 'C:\\Sistema' && !this.isSystemUnlocked()) {
      return { ok: false, reason: fsText.errSystemLocked };
    }

    if (node.coreKey === 'voz') {
      if (!options?.viaCmd) {
        return { ok: false, reason: fsText.errVozExplorer };
      }
      if (!options?.isFrozen) {
        return { ok: false, reason: fsText.errVozNotFrozen };
      }
    }

    node.deleted = true;
    this.emit();
    return {
      ok: true,
      node,
      wasClone: node.type === 'clone',
      coreKey: node.coreKey,
    };
  }

  public updateFileContent(id: string, content: string): void {
    const node = this.nodes.find((n) => n.id === id);
    if (!node) return;
    node.content = content;
    this.emit();
  }

  public sabotageNotepadFile(id: string, message: string): boolean {
    const node = this.nodes.find((n) => n.id === id);
    if (!node || typeof node.content !== 'string') return false;
    if (node.content.includes(message)) return false;
    node.content = `${message}\n\n${node.content}`;
    this.emit();
    return true;
  }

  public restoreNotepadFile(id: string): boolean {
    const node = this.nodes.find((n) => n.id === id);
    if (!node || typeof node.originalContent !== 'string') return false;
    node.content = node.originalContent;
    this.emit();
    return true;
  }

  public emptyRecycleBin(): number {
    const count = this.nodes.filter((n) => n.deleted && n.type === 'clone').length;
    this.nodes = this.nodes.filter((n) => !(n.deleted && n.type === 'clone'));
    this.emit();
    return count;
  }
}

export const fileSystem = new VirtualFileSystem();
