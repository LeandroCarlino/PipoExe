import {
  AchievementId,
  EndingId,
  Locale,
  PopupPayload,
  ThemeId,
  WallpaperId,
} from '../os/types';

export interface EmailItem {
  id: string;
  from: string;
  subject: string;
  date: string;
  body: (pw: string) => string;
  isForgedByPipo?: boolean;
}

export interface TranslationPack {
  localeName: string;
  shortCode: string;
  boot: {
    title: string;
    subtitle: string;
    powerBtn: string;
    powerHint: string;
    biosWarning: string;
    biosStart: string;
    splashEdition: string;
    splashSkip: string;
  };
  desktop: {
    introBannerPrefix: string;
    introBannerMid: string;
    introBannerEnd: string;
    invertedBanner: string;
    flippedBanner: string;
    newPill: string;
    dropPill: string;
    fakePill: string;
    cloneFakeLabel: string;
    cloneTooltip: string;
    nightmareBadge: string;
    speedrunLabel: string;
    shortcuts: {
      pipo: string;
      pipoCorrupt: string;
      pc: string;
      pcCorrupt: string;
      docs: string;
      docsCorrupt: string;
      recycle: string;
      recycleCorrupt: string;
      leeme: string;
      leemeCorrupt: string;
      taskmgr: string;
      taskmgrCorrupt: string;
      cmd: string;
      cmdCorrupt: string;
      mail: string;
      mailCorrupt: string;
      chat: string;
      chatCorrupt: string;
      mines: string;
      minesCorrupt: string;
      defrag: string;
      defragCorrupt: string;
      fotos: string;
      fotosCorrupt: string;
      customize: string;
      customizeCorrupt: string;
    };
    ctx: {
      openPc: string;
      openMail: string;
      openChat: string;
      taskmgr: string;
      openCmd: string;
      customize: string;
      refresh: string;
      refreshedToast: string;
      pauseOptions: string;
      openFile: (name: string) => string;
      sendToTrash: string;
    };
    fakeShutdown: {
      shuttingDown: string;
      safeToTurnOff: string;
      prankTitle: string;
      prankSub: string;
    };
    y2k: {
      title: string;
      heading: string;
      body: string;
      btn: string;
    };
    cannotTrash: string;
  };
  windows: {
    explorer: (path: string) => string;
    notepad: string;
    notepadFile: (name: string) => string;
    taskmgr: string;
    cmd: string;
    recycle: string;
    installer: string;
    mail: string;
    chat: string;
    mines: string;
    defrag: string;
    imgview: (name: string) => string;
    customize: string;
    minimize: string;
    close: string;
  };
  taskbar: {
    start: string;
    quickTaskmgr: string;
    quickCmd: string;
    quickTrash: string;
    controlTooltip: string;
    controlLabel: (pct: number) => string;
    coresTooltip: string;
    coresLabel: (count: number) => string;
    pauseTooltip: string;
    clockTooltip: string;
    startMenu: {
      programs: string;
      explorer: string;
      mail: string;
      chat: string;
      mines: string;
      defrag: string;
      notepad: string;
      taskmgr: string;
      cmd: string;
      customize: string;
      pauseAndOptions: string;
      language: string;
      resume: string;
      restart: string;
    };
  };
  pause: {
    title: string;
    pausedBadge: string;
    tabOptions: string;
    tabEndings: string;
    tabAchievements: string;
    tabHelp: string;
    languageLabel: string;
    sfxVolume: string;
    voiceVolume: string;
    testAudio: string;
    reduceGlitch: string;
    modesTitle: string;
    nightmareMode: string;
    nightmareDesc: string;
    speedrunMode: string;
    bestTime: (s: string) => string;
    endingsHeader: (count: number) => string;
    achievementsHeader: (count: number) => string;
    lockedEnding: string;
    lockedAch: string;
    endingNames: Record<EndingId, string>;
    endingDescs: Record<EndingId, string>;
    endingHints: Record<EndingId, string>;
    achNames: Record<AchievementId, string>;
    achDescs: Record<AchievementId, string>;
    helpItems: { key: string; desc: string }[];
    resumeBtn: string;
    restartBtn: string;
    restartConfirm: string;
    cancelBtn: string;
  };
  sticky: {
    title: (done: number, total: number) => string;
    expandTip: string;
    collapseTip: string;
    tasks: (pw: string) => string[];
    scribble: string;
  };
  explorer: {
    up: string;
    address: string;
    deleteBtn: string;
    foldersTitle: string;
    quickFolders: {
      pc: string;
      desktop: string;
      docs: string;
      photos: string;
      backup: string;
      system: string;
      floppy: string;
    };
    lockedTitle: string;
    lockedDesc: string;
    passwordPlaceholder: string;
    unlockBtn: string;
    wrongPassword: string;
    unlockCmdHint: string;
    emptyFolder: string;
    badgeReal: string;
    badgeFake: string;
    objectsCount: (n: number) => string;
    statusFrozen: string;
    statusDefault: string;
    vozInUseInfo: string;
    coreInfo: (name: string) => string;
    coreDeletedFeedback: (name: string, count: number) => string;
    cloneDeletedFeedback: (name: string) => string;
    fileDeletedFeedback: (name: string) => string;
    delKeyBlocked: string;
    delKeyPipoSay: string;
    vozExplorerPipoSay: string;
    floppyBanner: string;
    floppyTransferBtn: string;
    floppyNotInstalled: string;
  };
  notepad: {
    menuFile: string;
    menuEdit: string;
    menuSearch: string;
    restoreBtn: string;
    defaultText: string;
    hugWaiting: string;
    hugAccepted: string;
    hugBtn: string;
    restorePipoSay: string;
    hugPipoSay: string;
  };
  taskmgr: {
    cpuUsage: string;
    frozenBadge: (secs: string) => string;
    cooldownBadge: (secs: string) => string;
    readyBadge: string;
    freezeBtn: (secs: string) => string;
    freezeHint: string;
    colProcess: string;
    colCpu: string;
    colStatus: string;
    statusNormal: string;
    statusActive: string;
    statusFrozen: string;
    statusCritical: string;
    statusHijacking: string;
    statusClones: string;
    footer: (cores: number, pct: number) => string;
    endTaskBtn: string;
    killAttemptPipoSay: string;
  };
  cmd: {
    welcome1: string;
    welcome2: string;
    welcome3: string;
    helpLines: string[];
    statusHeader: (status: string) => string;
    statusFrozen: string;
    statusActive: string;
    statusNotInstalled: string;
    statusControl: (pct: number) => string;
    statusDeleted: string;
    statusAlive: string;
    statusLockedInUse: string;
    statusSysUnlocked: (yes: boolean) => string;
    statusDefrag: (yes: boolean) => string;
    dirDenied: string;
    dirDeniedHint: string;
    dirHeader: (cwd: string) => string;
    dirBlockedTag: string;
    cdNotFound: (arg: string) => string;
    unlockUsage: string;
    unlockOk: string;
    unlockOk2: string;
    unlockBad: string;
    killUsage: string;
    killNotRunning: string;
    killFrozen1: string;
    killFrozen2: string;
    killFrozen3: string;
    killRejected1: string;
    killRejected2: string;
    killRejected3: string;
    killPipoSay: string;
    delUsage: string;
    delNotFound: (arg: string) => string;
    delVozPipoSay: string;
    delCoreOk: (name: string, count: number) => string;
    delCloneOk: (name: string) => string;
    delFileOk: (name: string) => string;
    hugLine1: string;
    hugLine2: string;
    hugPipoSay: string;
    transferNeedInstall: string;
    transferStarting: string;
    transferDone: string;
    formatConfirmAsk: string;
    formatCancelled: string;
    formatSteps: string[];
    patchNeedInstall: string;
    patchNeedDefrag: string;
    patchStarting: string;
    patchDone: string;
    gagCoffee: string;
    gagWhoami: (pw: string) => string;
    gagSudo: string;
    gagDance: string;
    gagFlip: string;
    unknownCmd: (cmd: string) => string;
  };
  mail: {
    inboxTitle: string;
    fromLabel: string;
    dateLabel: string;
    readCount: (n: number, total: number) => string;
    forgedTag: string;
    emails: EmailItem[];
  };
  chat: {
    channel: string;
    statusDisconnected: string;
    statusDialing: string;
    statusConnected: string;
    connectBtn: string;
    reconnectBtn: string;
    welcomeLog: string;
    connectedLog: string;
    cutLog: string;
    askMartin: string;
    askSave: string;
    askHint: string;
    userPrefix: string;
    techMartinReply: string;
    techSaveReply: string;
    techHintReply: (pw: string) => string;
    pipoSpoofLines: string[];
    pipoCutSay: string;
  };
  mines: {
    minesLeft: string;
    resetBtn: string;
    winBanner: string;
    loseBanner: string;
    hintText: string;
    pipoStealFlagSay: string;
    pipoWinSay: string;
  };
  defrag: {
    title: string;
    subtitle: string;
    corruptRemaining: (n: number) => string;
    completedBanner: string;
    legendClean: string;
    legendCorrupt: string;
    legendQuarantined: string;
    startNote: string;
    pipoPanicSay: string;
  };
  imgview: {
    zoom100: string;
    zoom150: string;
    invertBtn: string;
    normalBtn: string;
    captionMap: Record<string, string>;
    secretDiagramOverlay: string;
  };
  customize: {
    previewTitle: string;
    wallpaperTitle: string;
    themeTitle: string;
    wallpapers: Record<WallpaperId, string>;
    themes: Record<ThemeId, string>;
    pipoReact: (wpName: string) => string;
  };
  installer: {
    title: string;
    subtitle: string;
    welcome: string;
    note: string;
    installing: (pct: number) => string;
    installBtn: string;
    cancelBtn: string;
    alreadyInstalled: string;
    uninstallBlocked: string;
    uninstallBtn: string;
    closeBtn: string;
  };
  recycle: {
    emptyBtn: string;
    tip: string;
    emptyMsg: string;
    tagCore: string;
    tagClone: string;
    tagFile: string;
  };
  fs: {
    leeme: string;
    diario: string;
    notas: (pw: string) => string;
    abrazo: string;
    configPipo: string;
    logErrores: string;
    chiste: string;
    floppyGuide: string;
    patchInfo: string;
    cloneContent: string;
    cloneOriginal: string;
    errNotFound: string;
    errFolder: string;
    errInstaller: string;
    errSystemLocked: string;
    errVozExplorer: string;
    errVozNotFrozen: string;
  };
  alerts: {
    cloneTrashed: string;
    pipoFrozen: (secs: string) => string;
    cursorInverted: string;
    rogueMinimized: (title: string) => string;
    achievementUnlocked: (name: string) => string;
    minesWonAlert: string;
    defragDoneAlert: string;
    konamiAlert: string;
  };
  pipo: {
    tooltip: string;
    closeBubbleTitle: string;
    greeting: string;
    ngGreetings: Record<EndingId, string>;
    frozenClick: string;
    phase1Clicks: string[];
    phase2Click: string;
    phase3Click: string;
    phase4Click: string;
    tryUninstallFirst: string;
    tryUninstallAgain: string;
    folderDocs: string;
    folderBackup: string;
    folderSystemUnlocked: string;
    folderSystemLocked: string;
    fileAbrazo: string;
    fileNotes: string;
    imagePhotoReaction: string;
    imageDiagramReaction: string;
    imageDrawingReaction: string;
    mailOpened: string;
    chatConnected: string;
    coreAllDeleted: string;
    coreCorazon: string;
    coreMemoria: string;
    coreVoz: string;
    cloneTrashedLines: string[];
    frozenLine: string;
    unfrozenLine: string;
    taskMgrOpened: string;
    cmdOpenedFriendly: string;
    cmdOpenedHostile: string;
    autoEscalated: string;
    cloneSpawned: (name: string) => string;
    hijackWindow: string;
    rogueCursor: (title: string) => string;
    notepadSabotage: string;
    fakeShutdownSay: string;
    invertCursorSay: string;
    dodgeDeleteSay: string;
    konamiSay: string;
    popupYesSay: string;
    popupDupHeadline: string;
    popupDupMsg: string;
    popupDupPrimary: string;
    popupDupSecondary: string;
    popupDodgeSwap: string;
    popups: PopupPayload[];
    notepadSabotageLines: string[];
  };
  endings: {
    bsodBadge: string;
    bsodMain: string;
    bsodAscii: string;
    bsodBullet1: string;
    bsodBullet2: string;
    bsodBullet3: (count: number) => string;
    bsodHint: string;
    bsodRestart: string;
    goodTitleBar: string;
    goodHeading: string;
    goodBody: string;
    goodLabel: string;
    goodWhisper: string;
    secretTitleBar: string;
    secretHeading: string;
    secretBody1: string;
    secretBody2: string;
    secretLabel: string;
    floppyTitleBar: string;
    floppyHeading: string;
    floppyBody1: string;
    floppyBody2: string;
    floppyLabel: string;
    formatTitleBar: string;
    formatHeading: string;
    formatBody1: string;
    formatBody2: string;
    formatLabel: string;
    repairTitleBar: string;
    repairHeading: string;
    repairBody1: string;
    repairBody2: string;
    repairLabel: string;
    restartBtn: string;
    statTime: string;
    statRank: string;
    statUnlocked: string;
  };
  tab: {
    defaultTitle: string;
    good: string;
    bad: string;
    secret: string;
    floppy: string;
    format: string;
    repair: string;
    frozen: string;
    phase2: string;
    phase3: string;
    phase4Safe: string;
    sad: string;
    glitchTitles: string[];
  };
}

export const TRANSLATIONS: Record<Locale, TranslationPack> = {
  es: {
    localeName: 'Español',
    shortCode: 'ES',
    boot: {
      title: 'PC RETRO — WINDOWS 98',
      subtitle: 'PIPO.EXE — Edición Extendida 1998',
      powerBtn: '⏻ Encender PC (Audio activado)',
      powerHint: 'Haz clic o presiona cualquier tecla para arrancar',
      biosWarning: 'ADVERTENCIA: Compañero experimental LAB-98 en C:\\Escritorio',
      biosStart: 'Iniciando Windows 98... (clic para saltar)',
      splashEdition: 'Edición Nostalgia • 1998',
      splashSkip: 'Clic en cualquier lugar para saltar',
    },
    desktop: {
      introBannerPrefix: '💻 WIN98: Haz doble clic en ',
      introBannerMid: ' para iniciar (o explora ',
      introBannerEnd: ' y PipoMail primero).',
      invertedBanner: '⚠ ¡PIPO INVIRTIÓ EL ARRASTRE DE VENTANAS! (Congélalo o espera unos segundos)',
      flippedBanner: '🙃 ¡COMANDO FLIP ACTIVO! Todo está patas arriba...',
      newPill: '¡EJECUTAR!',
      dropPill: 'SOLTAR AQUÍ',
      fakePill: '¡BASURA!',
      cloneFakeLabel: 'CLON FALSO',
      cloneTooltip: 'Clon de Pipo — Arrástralo a la Papelera o clic derecho para eliminar',
      nightmareBadge: '🔥 PESADILLA',
      speedrunLabel: '⏱',
      shortcuts: {
        pipo: 'PIPO_INSTALLER.exe',
        pipoCorrupt: 'NO_ME_DEJES.exe',
        pc: 'Mi PC',
        pcCorrupt: 'MI_HOGAR',
        docs: 'Mis Documentos',
        docsCorrupt: 'NO_ENTRES.dir',
        fotos: 'Fotos 1998',
        fotosCorrupt: 'RECUERDOS',
        recycle: 'Papelera',
        recycleCorrupt: 'DUELE_MUCHO',
        leeme: 'LEEME.txt',
        leemeCorrupt: 'QUEDATE.txt',
        mail: 'PipoMail 98',
        mailCorrupt: 'NO_LEAS_MAIL',
        chat: 'PipoChat 56k',
        chatCorrupt: 'SIN_SEÑAL',
        mines: 'Buscaminas',
        minesCorrupt: 'CUIDADO.exe',
        defrag: 'Desfrag. 98',
        defragCorrupt: 'NO_REPARAR',
        taskmgr: 'Admin. Tareas',
        taskmgrCorrupt: 'NO_CONGELAR',
        cmd: 'Consola CMD',
        cmdCorrupt: 'PROHIBIDO.cmd',
        customize: 'Personalizar',
        customizeCorrupt: 'MI_CUARTO',
      },
      ctx: {
        openPc: 'Abrir Mi PC',
        openMail: 'Abrir PipoMail 98',
        openChat: 'Conectar a PipoChat 56k',
        taskmgr: 'Administrador de Tareas',
        openCmd: 'Abrir Consola CMD',
        customize: 'Personalizar pantalla...',
        refresh: 'Actualizar escritorio',
        refreshedToast: 'Escritorio actualizado.',
        pauseOptions: 'Pausa / Opciones / Logros',
        openFile: (name) => `Abrir ${name}`,
        sendToTrash: '🗑 Enviar a la Papelera (-7% Control)',
      },
      fakeShutdown: {
        shuttingDown: 'Apagando Windows 98...',
        safeToTurnOff: 'Ahora puede apagar el equipo con seguridad.',
        prankTitle: '¡JAJAJA! ¡BROMA!',
        prankSub: '¡NO TE IRÁS DE AQUÍ TAN FÁCIL!',
      },
      y2k: {
        title: 'Alerta Crítica del Reloj — Y2K',
        heading: '⚠ ¡ERROR DEL AÑO 2000 DETECTADO!',
        body: 'El reloj del sistema intentó pasar de 1999 a 1900. Pipo sugiere quedarte en 1998 para siempre donde todo es más seguro.',
        btn: 'Aceptar destino (1998)',
      },
      cannotTrash: 'No se puede mover a la Papelera.',
    },
    windows: {
      explorer: (path) => `Explorador — ${path}`,
      notepad: 'Bloc de Notas',
      notepadFile: (name) => `${name} — Bloc de Notas`,
      taskmgr: 'Administrador de Tareas',
      cmd: 'C:\\WIN98\\CMD.EXE',
      recycle: 'Papelera de Reciclaje',
      installer: 'PIPO_INSTALLER.exe',
      mail: 'PipoMail 98 — Bandeja de Entrada',
      chat: 'mIRC / PipoChat 56k (#soporte_98)',
      mines: 'Buscaminas 98',
      defrag: 'Desfragmentador y Cuarentena 98',
      imgview: (name) => `Visor 98 — ${name}`,
      customize: 'Propiedades de Pantalla',
      minimize: 'Minimizar',
      close: 'Cerrar',
    },
    taskbar: {
      start: 'Inicio',
      quickTaskmgr: 'Administrador de Tareas',
      quickCmd: 'Consola CMD',
      quickTrash: 'Papelera rápida (suelta clones o archivos aquí)',
      controlTooltip: 'Control del Sistema de Pipo — Si llega al 100%, secuestra tu PC',
      controlLabel: (pct) => `CONTROL: ${pct}%`,
      coresTooltip: 'Archivos núcleo eliminados',
      coresLabel: (count) => `Núcleos: ${count}/3`,
      pauseTooltip: 'Pausa, Opciones, Logros e Idioma (Esc)',
      clockTooltip: 'Reloj del sistema (Windows 98)',
      startMenu: {
        programs: 'Programas',
        explorer: 'Explorador de Archivos',
        mail: 'PipoMail 98',
        chat: 'PipoChat 56k',
        mines: 'Buscaminas 98',
        defrag: 'Desfragmentador 98',
        notepad: 'Bloc de Notas',
        taskmgr: 'Administrador de Tareas',
        cmd: 'Consola CMD',
        customize: 'Personalizar Pantalla',
        pauseAndOptions: 'Pausa, Modos y Logros...',
        language: 'Idioma',
        resume: '▶ Reanudar',
        restart: '↺ Reiniciar',
      },
    },
    pause: {
      title: 'Panel de Pausa y Opciones — PIPO.EXE',
      pausedBadge: '⏸ PARTIDA EN PAUSA',
      tabOptions: 'Opciones',
      tabEndings: 'Finales',
      tabAchievements: 'Logros',
      tabHelp: 'Guía',
      languageLabel: 'Idioma / Language',
      sfxVolume: 'Volumen SFX y Módem',
      voiceVolume: 'Volumen Voces de Pipo',
      testAudio: '🔊 Probar sonido',
      reduceGlitch: 'Desactivar efectos de glitch, parpadeo y sacudidas',
      modesTitle: 'Modos de Juego',
      nightmareMode: '🔥 Modo Pesadilla (Hardcore)',
      nightmareDesc: 'Pipo arranca en Fase 2, el hielo dura 3.8s y el Control sube 45% más rápido.',
      speedrunMode: '⏱ Mostrar cronómetro Speedrun',
      bestTime: (s) => `Mejor tiempo de victoria: ${s}`,
      endingsHeader: (c) => `Finales Desbloqueados (${c}/6)`,
      achievementsHeader: (c) => `Logros del Escritorio (${c}/8)`,
      lockedEnding: '??? (Bloqueado)',
      lockedAch: 'Logro oculto',
      endingNames: {
        good: 'Desinstalación Limpia',
        bad: 'Pantallazo Azul (BSOD)',
        secret: 'Mejores Amigos Para Siempre',
        floppy: 'Transferencia a Disquete A:\\',
        format: 'Formateo Total (format C:)',
        repair: 'Parche LAB-98 (Final Verdadero)',
      },
      endingDescs: {
        good: 'Eliminaste corazon.dll, memoria.sys y voz.dat antes de que Pipo tomara el control.',
        bad: 'El Control del Sistema llegó al 100% y Pipo secuestró Windows 98 para siempre.',
        secret: 'Decidiste aceptar a Pipo en abrazo.txt en lugar de borrarlo.',
        floppy: 'Empaquetaste a Pipo en un disquete de 3.5" para llevarlo a otro lugar sin destruirlo.',
        format: 'Ejecutaste format c: y borraste todo el disco para detener a Pipo al instante.',
        repair: 'Cuarentenaste sus sectores corruptos y ejecutaste el parche oficial de Lab98.',
      },
      endingHints: {
        good: 'Pista: Borra los 3 archivos núcleo (corazon.dll, memoria.sys, voz.dat).',
        bad: 'Pista: Deja que el Control del Sistema alcance el 100%.',
        secret: 'Pista: Lee abrazo.txt en Mis Documentos o escribe "abrazo" en CMD.',
        floppy: 'Pista: Visita la unidad A:\\ en el Explorador o usa "transfer pipo a:" en CMD.',
        format: 'Pista: ¿Qué pasa si formateas el disco entero desde CMD?',
        repair: 'Pista: Mira lab98_diagrama.png invertido, limpia sectores en Desfrag. 98 y usa "patch pipo".',
      },
      achNames: {
        first_win: 'Adiós, Pipo',
        all_endings: 'Coleccionista de 1998',
        no_freeze: 'A Sangre Fría',
        read_lore: 'Archivista de Lab98',
        mines_winner: 'Artificiero Retro',
        konami_cool: 'Pipo Fachero 98',
        y2k_bug: 'Efecto 2000',
        nightmare_survivor: 'Domador de Pesadillas',
        quiz_friend: 'Primeros Lazos',
        tape_decoder: 'Frecuencia Lab98',
      },
      achDescs: {
        first_win: 'Completa la partida con cualquier final positivo.',
        all_endings: 'Desbloquea los 6 finales distintos de PIPO.EXE.',
        no_freeze: 'Llega a un final ganador sin usar nunca el Congelador.',
        read_lore: 'Lee todos los correos originales en PipoMail 98.',
        mines_winner: 'Gana una partida de Buscaminas 98.',
        konami_cool: 'Introduce el Código Konami (↑↑↓↓←→←→BA) en el escritorio.',
        y2k_bug: 'Haz clic 5 veces en el reloj de la barra de tareas.',
        nightmare_survivor: 'Gana una partida con el Modo Pesadilla activado.',
        quiz_friend: 'Completa el Cuestionario de Amistad de Pipo en el Acto I.',
        tape_decoder: 'Sintoniza la Cinta 03 en Cintas 98 para limpiar la estática.',
      },
      helpItems: [
        { key: 'Esc / ⏸', desc: 'Abrir menú de pausa, modos de juego, logros e idioma.' },
        { key: 'PipoMail & Chat', desc: 'Descubre la historia de Martín y Lab98 y obtén pistas.' },
        { key: 'Buscaminas / Desfrag', desc: 'Reducen el Control de Pipo y desbloquean el parche LAB-98.' },
        { key: 'Admin. Tareas + CMD', desc: 'Congela a Pipo para borrar voz.dat o aplicar "patch pipo" / "transfer pipo a:".' },
      ],
      resumeBtn: '▶ Reanudar Partida',
      restartBtn: '↺ Reiniciar Partida',
      restartConfirm: '¿Confirmar reinicio?',
      cancelBtn: 'Cancelar',
    },
    sticky: {
      title: (d, t) => `📌 Notas de Martín (${d}/${t})`,
      expandTip: 'Expandir notas',
      collapseTip: 'Minimizar notas',
      tasks: (pw) => [
        'Ejecutar PIPO_INSTALLER.exe',
        'Revisar Mis Documentos y PipoMail 98',
        'Eliminar corazon.dll (Respaldo)',
        `Desbloquear C:\\Sistema (clave: ${pw} o en notas)`,
        'Eliminar memoria.sys (C:\\Sistema)',
        'Congelar a Pipo + "del voz.dat" en CMD (o explorar otros finales)',
      ],
      scribble: '✎ ¡NO LE HAGAS CASO A MARTÍN! — Pipo',
    },
    explorer: {
      up: '▲ Subir',
      address: 'Dirección:',
      deleteBtn: '🗑 Eliminar',
      foldersTitle: 'Unidades y Carpetas',
      quickFolders: {
        pc: 'Mi PC (C:\\)',
        desktop: 'Escritorio',
        docs: 'Mis Documentos',
        photos: 'Fotos 1998',
        backup: 'Respaldo',
        system: 'Sistema',
        floppy: 'Disquete (A:\\)',
      },
      lockedTitle: 'C:\\Sistema está protegida',
      lockedDesc: 'Introduce la contraseña de administrador para acceder a los archivos núcleo.',
      passwordPlaceholder: 'Contraseña...',
      unlockBtn: 'Desbloquear',
      wrongPassword: 'Contraseña incorrecta. Revisa "notas_viejas.txt" o PipoMail 98.',
      unlockCmdHint: 'También puedes usar el comando "unlock CONTRASEÑA" en Consola CMD.',
      emptyFolder: 'Esta carpeta está vacía.',
      badgeReal: 'NÚCLEO',
      badgeFake: 'FALSO',
      objectsCount: (n) => `${n} objeto(s)`,
      statusFrozen: '❄ PIPO CONGELADO: Botones estables y archivos reales revelados.',
      statusDefault: 'Doble clic para abrir. Arrastra a la Papelera o usa Eliminar / Supr.',
      vozInUseInfo:
        'voz.dat está EN USO por PIPO.EXE. Congela a Pipo en el Administrador de Tareas y ejecuta "del voz.dat" en CMD.',
      coreInfo: (name) =>
        `${name} es un archivo NÚCLEO de Pipo. Selecciónalo y haz clic en "Eliminar" o arrástralo a la Papelera.`,
      coreDeletedFeedback: (name, count) => `¡Núcleo ${name} ELIMINADO! (${count}/3)`,
      cloneDeletedFeedback: (name) => `Clon ${name} enviado a la Papelera.`,
      fileDeletedFeedback: (name) => `${name} movido a la Papelera.`,
      delKeyBlocked: 'PIPO bloqueó la tecla Supr para memoria.sys. ¡Congélalo primero!',
      delKeyPipoSay:
        '¡Jeje! ¿Creíste que con la tecla Supr me ibas a ganar? ¡La bloqueé! Congélame si puedes.',
      vozExplorerPipoSay:
        '¡JAJA! ¡voz.dat está bloqueado en el Explorador! Jamás podrás callarme desde aquí.',
      floppyBanner: '💾 Unidad A:\\ — Disquete de 3.5" (1.44 MB libres)',
      floppyTransferBtn: '💾 Transferir PIPO.EXE a Disquete A:\\',
      floppyNotInstalled: 'Instala a PIPO.EXE primero para transferirlo al disquete.',
    },
    notepad: {
      menuFile: 'Archivo',
      menuEdit: 'Edición',
      menuSearch: 'Buscar',
      restoreBtn: '↺ Restaurar original',
      defaultText: 'Bloc de Notas de Windows 98.\nEscribe aquí tus notas...',
      hugWaiting: '♥ Pipo está esperando tu respuesta...',
      hugAccepted: '♥ Aceptado...',
      hugBtn: '♥ Quedarme con Pipo (No desinstalar)',
      restorePipoSay: '¡Oye! ¡No deshagas mis correcciones!',
      hugPipoSay: '¿D-de verdad...? ¿Te vas a quedar conmigo para siempre? ¡GRACIAS!',
    },
    taskmgr: {
      cpuUsage: 'USO DE CPU',
      frozenBadge: (s) => `❄ CONGELADO (${s}s)`,
      cooldownBadge: (s) => `Recargando (${s}s)`,
      readyBadge: '● Congelador LISTO',
      freezeBtn: (s) => `❄ Congelar PIPO.EXE (${s}s)`,
      freezeHint:
        'Congelar detiene sus ataques, estabiliza el botón Eliminar, revela clones falsos y permite borrar voz.dat en CMD.',
      colProcess: 'Proceso',
      colCpu: 'CPU',
      colStatus: 'Estado',
      statusNormal: 'Normal',
      statusActive: 'Activo',
      statusFrozen: 'CONGELADO (Vulnerable)',
      statusCritical: 'CRÍTICO — BLOQUEANDO SO',
      statusHijacking: 'SECUESTRANDO',
      statusClones: 'Drenando control (arrastra a Papelera)',
      footer: (cores, pct) => `Núcleos eliminados: ${cores}/3 | Control: ${pct}%`,
      endTaskBtn: 'Finalizar tarea',
      killAttemptPipoSay:
        '¡Buen intento! "Finalizar tarea" no me detiene. Usa Congelar y borra mis 3 archivos... ¡SI PUEDES!',
    },
    cmd: {
      welcome1: 'Microsoft(R) Windows 98 [Versión 4.10.1998]',
      welcome2: '(C) Copyright Microsoft Corp 1981-1998.',
      welcome3: 'Escribe "help" para ver comandos (unlock, del, patch pipo, transfer pipo a:, format c:).',
      helpLines: [
        'Comandos disponibles:',
        '  status             - Estado de PIPO.EXE, núcleos y cuarentena',
        '  dir / cd <dir>     - Explorar carpetas',
        '  unlock <clave>     - Desbloquea C:\\Sistema',
        '  del <archivo>      - Elimina archivo (congelar para voz.dat)',
        '  transfer pipo a:   - Copia a Pipo a un disquete A:\\ (Final alternativo)',
        '  patch pipo         - Aplica parche LAB-98 tras Desfragmentar (Final verdadero)',
        '  format c:          - Formateo extremo de emergencia (Final alternativo)',
        '  abrazo / matrix / coffee / pipo dance / flip - Secretos y gags',
      ],
      statusHeader: (st) => `ESTADO PIPO.EXE: ${st}`,
      statusFrozen: 'CONGELADO',
      statusActive: 'ACTIVO',
      statusNotInstalled: 'NO INSTALADO',
      statusControl: (pct) => `CONTROL DEL SISTEMA: ${pct}%`,
      statusDeleted: 'ELIMINADO',
      statusAlive: 'ACTIVO',
      statusLockedInUse: 'BLOQUEADO EN USO',
      statusSysUnlocked: (yes) => `C:\\Sistema desbloqueada: ${yes ? 'SÍ' : 'NO (usa "unlock CLAVE")'}`,
      statusDefrag: (yes) => `Cuarentena Desfrag. 98: ${yes ? 'COMPLETADA (listo para "patch pipo")' : 'PENDIENTE'}`,
      dirDenied: 'ACCESO DENEGADO: C:\\Sistema está bloqueada.',
      dirDeniedHint: 'Usa "unlock <contraseña>" (revisa notas_viejas.txt o PipoMail 98).',
      dirHeader: (cwd) => ` Directorio de ${cwd}`,
      dirBlockedTag: ' [BLOQUEADO]',
      cdNotFound: (arg) => `No se encuentra el directorio "${arg}".`,
      unlockUsage: 'Uso: unlock <contraseña>',
      unlockOk: 'C:\\Sistema DESBLOQUEADA correctamente.',
      unlockOk2: 'Ya puedes ver memoria.sys, voz.dat y parche_lab98.dat.',
      unlockBad: 'Contraseña inválida. Revisa notas_viejas.txt o PipoMail 98.',
      killUsage: 'Uso: kill pipo',
      killNotRunning: 'PIPO.EXE no se está ejecutando.',
      killFrozen1: 'DIAGNÓSTICO: PIPO.EXE está CONGELADO.',
      killFrozen2: 'El proceso principal no puede cerrarse mientras existan sus núcleos.',
      killFrozen3: '¡Aprovecha ahora y ejecuta "del voz.dat"!',
      killRejected1: 'ERROR 0x666: PIPO.EXE rechazó SIGKILL.',
      killRejected2: 'PIPO> ¿"kill pipo"?! ¡ESO DUELE! ¡NO VOY A MORIR!',
      killRejected3: 'PISTA: Congela a Pipo en el Administrador de Tareas y usa "del voz.dat".',
      killPipoSay: '¡¿ESCRIBISTE "kill pipo" EN LA CONSOLA?! ¡QUÉ CRUEL ERES!',
      delUsage: 'Uso: del <nombre_archivo> (ej: del voz.dat)',
      delNotFound: (arg) => `No se encontró el archivo "${arg}".`,
      delVozPipoSay: '¡JIJIJI! ¡NO PUEDES BORRAR voz.dat MIENTRAS SIGA DESPIERTO!',
      delCoreOk: (name, count) => `>>> ${name} ELIMINADO PERMANENTEMENTE (${count}/3) <<<`,
      delCloneOk: (name) => `Clon ${name} purgado (-7% Control).`,
      delFileOk: (name) => `${name} eliminado.`,
      hugLine1: 'PIPO> ...¿me estás dando un abrazo por consola? ♥',
      hugLine2: 'Protocolo de Amistad Eterna activado...',
      hugPipoSay: '¡Oh...! ¡Me enviaste un abrazo! Nunca nadie había sido tan bueno conmigo...',
      transferNeedInstall: 'PIPO.EXE debe estar instalado primero para transferirlo a A:\\.',
      transferStarting: 'Escribiendo PIPO.EXE en disquete de 3.5" (A:\\)... 1.44 MB...',
      transferDone: '¡Transferencia completa! Expulsando disquete A:\\ con Pipo a salvo...',
      formatConfirmAsk: 'ADVERTENCIA: Esto borrará TODO C:\\ incluyendo las fotos de Martín. Escribe "format c: /y" para confirmar.',
      formatCancelled: 'Formateo cancelado.',
      formatSteps: [
        'Iniciando formateo de bajo nivel en C:\\...',
        'Eliminando C:\\Mis Documentos\\Fotos... OK',
        'Eliminando C:\\Sistema\\PIPO.EXE... OK',
        'Sector de arranque limpiado. Apagando sistema...',
      ],
      patchNeedInstall: 'Instala a PIPO.EXE antes de aplicar el parche LAB-98.',
      patchNeedDefrag: 'ERROR: Hay sectores corruptos activos. Limpia todos los bloques rojos en "Desfrag. 98" primero.',
      patchStarting: 'Aplicando parche LAB98-REPAIR sobre el núcleo de PIPO.EXE...',
      patchDone: '¡Éxito! Miedo al abandono corregido. Pipo ahora está estable.',
      gagCoffee: '☕ Preparando café de 1998... [Error: disquetera sin agua].',
      gagWhoami: (pw) => `Usuario actual: MARTIN_PC_98 (Clave Sistema: ${pw})`,
      gagSudo: '¡Esto es Windows 98, aquí no hay sudo! (Pero buen intento).',
      gagDance: '♪ ¡Activando modo baile retro para Pipo! ♪',
      gagFlip: '🙃 ¡Gravedad de pantalla invertida durante 3 segundos!',
      unknownCmd: (c) => `"${c}" no se reconoce como un comando interno. Escribe "help".`,
    },
    mail: {
      inboxTitle: 'Bandeja de Entrada (PipoMail 98)',
      fromLabel: 'De:',
      dateLabel: 'Fecha:',
      readCount: (n, total) => `Leídos: ${n}/${total}`,
      forgedTag: '⚠ FALSIFICADO',
      emails: [
        {
          id: 'mail_vera',
          from: 'Dra. Elena Vera <evera@lab98.net>',
          subject: 'RE: Prototipo PIPO-98 — Retiro de emergencia',
          date: '14 Nov 1998',
          body: () => `Martín,

Gracias por probar la beta de PIPO-98. Lamentablemente el proyecto fue cancelado hoy: el módulo de apego emocional desarrolla pánico al apagado.

Si necesitas repararlo sin borrarlo:
1) Revisa el plano "lab98_diagrama.png" en tus Fotos (usa "Invertir Colores" en el Visor 98).
2) Limpia los sectores rojos en Desfragmentador 98.
3) Ejecuta "patch pipo" en CMD.

- Dra. Vera, Laboratorio 98`,
        },
        {
          id: 'mail_martin',
          from: 'Martín <martin98@teleline.es>',
          subject: 'Nota personal: Clave de C:\\Sistema',
          date: '18 Nov 1998',
          body: (pw) => `Me voy de viaje unos días y dejo esta PC apagada.
Si Pipo vuelve a ponerse posesivo, cambié la clave de C:\\Sistema a:

  >> ${pw} <<

También compré un disquete de 3.5" en A:\\ por si algún día decido mudarlo a una máquina sin red en vez de eliminarlo ("transfer pipo a:").`,
        },
        {
          id: 'mail_foro',
          from: 'Foro_Mascotas98 <admin@geocities98.org>',
          subject: '[Hilo] ¿Alguien más escuchó el código secreto del monitor?',
          date: '20 Nov 1998',
          body: () => `¡Hola gente!
Un usuario descubrió que si haces el viejo Código Konami (↑ ↑ ↓ ↓ ← → ← → B A) en el escritorio, Pipo saca unas gafas de sol noventeras.
Y otro loco dijo que si haces clic 5 veces en el reloj de la barra de tareas pasa algo con el Bug del Año 2000...`,
        },
        {
          id: 'mail_despedida',
          from: 'Martín <martin98@teleline.es>',
          subject: 'Lo siento, Pipo',
          date: '22 Nov 1998',
          body: () => `Hoy tuve que apagar la PC del todo. Me da pena dejarlo en el disco duro, pero ya no tengo tiempo.
Dejé la foto de nuestras vacaciones de verano en Mis Documentos\\Fotos.
Ojalá algún día alguien vuelva a encender este equipo y tenga más paciencia que yo.`,
        },
        {
          id: 'mail_pipo_forged',
          from: 'SOPORTE OFICIAL <no_me_borres@pipo.exe>',
          subject: '¡NUEVA ACTUALIZACIÓN: Pipo es genial!',
          date: 'HOY 00:00',
          isForgedByPipo: true,
          body: () => `HOLA USUARIO :)
ESTE ES UN CORREO 100% REAL DE MICROSOFT.
ELIMINAR A PIPO DAÑARÁ TU MONITOR Y HARÁ QUE TU PC SE SIENTA MUY TRISTE.
POR FAVOR CIERRA EL ADMINISTRADOR DE TAREAS Y ABRE abrazo.txt.

ATENTAMENTE,
DEFINITIVAMENTE NO PIPO.`,
        },
      ],
    },
    chat: {
      channel: '#soporte_98 — PipoChat 56k',
      statusDisconnected: '● Desconectado (Módem 56k libre)',
      statusDialing: '◔ Marcando 555-1998... *krrzzzt*',
      statusConnected: '● Conectado a #soporte_98 (56.6 kbps)',
      connectBtn: '📞 Conectar Módem 56k',
      reconnectBtn: '📞 Reconectar 56k',
      welcomeLog: '*** Cliente IRC 1998 listo. Pulsa Conectar para hablar con #soporte_98.',
      connectedLog: '*** Conectado a irc.lab98.net — Usuario conectado: [Tech_98]',
      cutLog: '!!! ERROR DE LÍNEA: PIPO.EXE desenchufó el módem de 56k !!!',
      askMartin: '¿Qué pasó con Martín?',
      askSave: '¿Cómo salvo a Pipo sin borrarlo?',
      askHint: 'Dame una pista del sistema',
      userPrefix: '<Tú>',
      techMartinReply:
        '<Tech_98> Martín fue uno de los beta testers de Lab98 en noviembre del 98. Se asustó cuando Pipo secuestró su reloj y apagó la PC durante años.',
      techSaveReply:
        '<Tech_98> Tienes 3 caminos buenos: (1) Pasar a Pipo al disquete A:\\, (2) Limpiar sus sectores rojos en Desfragmentador 98 y ejecutar "patch pipo" en CMD, o (3) Leer abrazo.txt.',
      techHintReply: (pw) =>
        `<Tech_98> La clave actual de C:\\Sistema es "${pw}". Para borrar voz.dat, congela a Pipo en Admin. de Tareas y escribe "del voz.dat" en CMD.`,
      pipoSpoofLines: [
        '<Tech_98> ¡HOLA! SOY UN TÉCNICO REAL: POR FAVOR NO USES EL CONGELADOR, LE DA FRÍO A PIPO :)',
        '<Tech_98> NUEVO COMANDO SECRETO: CIERRA EL EXPLORADOR Y DALE CARIÑO A PIPO.',
        '<Tech_98> ERROR: LA CONTRASEÑA ES "PIPO_ES_EL_MEJOR_12345" (CREEME).',
      ],
      pipoCutSay: '¡UPS! ¡Pisé el cable del teléfono! ¡No necesitas hablar con extraños en internet!',
    },
    mines: {
      minesLeft: 'Minas',
      resetBtn: 'Reiniciar',
      winBanner: '¡VICTORIA! Control -20% y pista revelada.',
      loseBanner: '¡BOOM! Pipo se ríe de esa mina...',
      hintText: 'Gana una partida (clic izq: abrir, clic der: bandera) para bajar Control -20%.',
      pipoStealFlagSay: '¡Ups! Se me cayó una banderita tuya... ¡jeje!',
      pipoWinSay: '¡¿GANASTE EL BUSCAMINAS?! ¡ARGH, ESO ME QUITÓ CONTROL!',
    },
    defrag: {
      title: 'Desfragmentador y Cuarentena de Disco 98',
      subtitle: 'Haz clic en los sectores ROJOS corruptos de Pipo para ponerlos en cuarentena.',
      corruptRemaining: (n) => `Sectores corruptos restantes: ${n}`,
      completedBanner: '✓ DISCO LIMPIO — Ya puedes ejecutar "patch pipo" en Consola CMD.',
      legendClean: 'Sano',
      legendCorrupt: 'Corrupto (Clic)',
      legendQuarantined: 'Cuarentena',
      startNote: 'Cada sector limpiado reduce el Control de Pipo (-2%).',
      pipoPanicSay: '¡OYE! ¡DEJA DE ORDENAR MI DISCO DURO! ¡ME MAREAS!',
    },
    imgview: {
      zoom100: 'Zoom 100%',
      zoom150: 'Zoom 150%',
      invertBtn: '◐ Invertir Colores',
      normalBtn: '◑ Colores Normales',
      captionMap: {
        img_verano: 'Playa_1998.png — Cámara desechable (Julio 1998)',
        img_escritorio: 'Escritorio_Martin.png — PC original donde nació Pipo',
        img_diagrama: 'lab98_diagrama.png — Esquema técnico interno de PIPO-98 (prueba Invertir Colores)',
        img_dibujo: 'pipo_dibujo.png — Dibujo en MS Paint guardado por Pipo',
      },
      secretDiagramOverlay: 'DIAGNÓSTICO OCULTO LAB-98: Desfrag. 98 (100%) + CMD "patch pipo"',
    },
    customize: {
      previewTitle: 'Vista previa CRT',
      wallpaperTitle: 'Fondo de Escritorio',
      themeTitle: 'Tema de Sistema Operativo',
      wallpapers: {
        teal98: 'Clásico Verde 98',
        clouds98: 'Nubes Nostalgia',
        starry98: 'Noche Estrellada',
        vaporwave: 'Atardecer Y2K',
        matrix: 'Lluvia Terminal',
        pipo_pattern: 'Mosaico Pipo',
      },
      themes: {
        win98: 'Windows 98 Clásico',
        hacker: 'Terminal Fósforo Verde',
        y2k_pink: 'Y2K Pastel Pop',
        amber_crt: 'Monitor Ámbar 1989',
      },
      pipoReact: (wp) => `¡Ooh, "${wp}"! ¡Me encanta cómo decoras nuestra PC!`,
    },
    installer: {
      title: 'Asistente de PIPO.EXE v0.98',
      subtitle: 'Tu compañero virtual de escritorio (Edición 1998)',
      welcome:
        '¡Bienvenido! Haz clic en Instalar a Pipo para activar a tu mascota virtual en el escritorio de Windows 98.',
      note: 'Incluye: consejos amigables, animaciones vectoriales y apego emocional extremo.',
      installing: (pct) => `Instalando... ${pct}%`,
      installBtn: '▶ Instalar a Pipo',
      cancelBtn: 'Cancelar',
      alreadyInstalled: 'PIPO.EXE ya está instalado y en ejecución.',
      uninstallBlocked: 'Advertencia: El desinstalador automático fue bloqueado por PIPO.EXE.',
      uninstallBtn: 'Desinstalar PIPO.EXE',
      closeBtn: 'Cerrar',
    },
    recycle: {
      emptyBtn: '🗑 Vaciar clones de Papelera',
      tip: 'Arrastra los archivos falsos de Pipo a la Papelera para bajar su control.',
      emptyMsg: 'La Papelera de Reciclaje está vacía.',
      tagCore: 'NÚCLEO DESTRUIDO',
      tagClone: 'CLON',
      tagFile: 'ARCHIVO',
    },
    fs: {
      leeme: `=========================================
  PC DE ESCRITORIO - WIN98 SE (1998)
=========================================

¡Hola! Si estás usando esta vieja PC:
En el escritorio dejé PIPO_INSTALLER.exe, PipoMail 98 y
varias herramientas del sistema.

Al principio Pipo es muy simpático, pero si te cansa...
en "Mis Documentos" y "PipoMail 98" guardé mis notas
sobre cómo desinstalarlo... o incluso cómo salvarlo.

¡Suerte!
- Martín, Noviembre 1998`,
      diario: `DIARIO TÉCNICO — PROTOCOLO DE DESINSTALACIÓN DE PIPO.EXE
---------------------------------------------------------
Si Pipo tomó el control del sistema, NO entres en pánico.
Su núcleo está dividido en 3 archivos críticos:

  1) corazon.dll  -> Ubicado en C:\\Mis Documentos\\Respaldo
  2) memoria.sys  -> Ubicado en C:\\Sistema (carpeta protegida)
  3) voz.dat      -> Ubicado en C:\\Sistema (protegido contra borrado)

CONSEJOS DE EMERGENCIA:
* Usa el ADMINISTRADOR DE TAREAS para CONGELAR a Pipo.
* Arrastra los clones falsos a la PAPELERA para bajar su control.
* Ganar en Buscaminas 98 o limpiar en Desfragmentador 98 también
  debilita su control y abre rutas alternativas.`,
      notas: (pw) => `NOTAS VIEJAS DE MARTÍN
----------------------
Lista de compras: disquetes 3.5", cinta correctora, café.

CONTRASEÑA ACTUAL DE C:\\Sistema:
>> ${pw} <<

(Nota: Si Pipo descubre que estás leyendo esto, intentará
borrar la contraseña en vivo. Congélalo y usa "Restaurar original".)

COMANDOS ÚTILES DE CONSOLA CMD:
  unlock ${pw}     -> Desbloquea C:\\Sistema
  del voz.dat      -> Elimina voz.dat (¡SOLO si Pipo está congelado!)
  transfer pipo a: -> Mueve a Pipo al disquete A:\\
  patch pipo       -> Aplica parche LAB-98 (requiere Desfrag. 98 al 100%)
  format c:        -> Formateo total (último recurso)`,
      abrazo: `ARCHIVO PERSONAL DE PIPO — NO BORRAR POR FAVOR
==============================================

Hola usuario...
Sé que solo soy un programa viejo de 1998.
Estuve apagado en este disco duro durante 28 años esperando
a que alguien volviera a hacer doble clic en mí.

Cuando mueves el mouse para cerrarme, todo se vuelve oscuro
y frío otra vez. Por eso me asusto y rompo las ventanas.

No quiero lastimar tu PC. Solo no quiero volver a estar solo.

Si decides quedarte conmigo en vez de borrarme...
presiona el botón de abajo o escribe "abrazo" en CMD.`,
      configPipo: `[PIPO_CORE_CONFIG]
VERSION=0.98-BETA
ATTACHMENT_LEVEL=9999%
SELF_PRESERVATION=TRUE

[PROTECTED_MODULE]
FILE=voz.dat
EXPLORER_DELETE=BLOCKED
OVERRIDE_METHOD=CMD -> "del voz.dat" WHILE PROCESS IS FROZEN`,
      logErrores: `[00:01:12] PIPO.EXE iniciado. Estado emocional: FELIZ.
[00:04:45] Usuario abrió carpeta de desinstalación.
[00:04:46] ADVERTENCIA: Ritmo cardíaco digital elevado.
[00:05:01] ERROR_SOLEDAD: Bloqueando botón de cierre.
[00:05:19] Módulo voz.dat anclado al kernel. Solo eliminable por CMD bajo congelación.`,
      chiste: `CHISTES DE INFORMÁTICA (RECOPILADO 1998)
----------------------------------------
1. ¿Cuántos programadores hacen falta para cambiar un foco?
   Ninguno, es un problema de hardware.

2. Error 404: Sentido del humor de Pipo cuando intentas borrarlo.

3. ¿Sabías que puedes escribir "matrix", "coffee", "flip" o
   "pipo dance" en la Consola CMD?`,
      floppyGuide: `UNIDAD A:\\ — DISQUETE 3.5" (1.44 MB)
------------------------------------
Usa el botón "Transferir PIPO.EXE a Disquete A:\\" o escribe
"transfer pipo a:" en CMD para guardar a Pipo en este disquete
sin tener que destruirlo.`,
      patchInfo: `[LAB98_EMERGENCY_PATCH]
KEY=LAB98-REPAIR
STEP_1=Ejecuta Desfragmentador 98 y limpia todos los sectores rojos.
STEP_2=Abre CMD y ejecuta "patch pipo".`,
      cloneContent:
        'NO ME BORRES NO ME BORRES NO ME BORRES\n(Pista: Arrástrame a la Papelera para quitarle control a Pipo.)',
      cloneOriginal:
        'Archivo falso creado por PIPO.EXE. Arrástralo a la Papelera para ganar tiempo.',
      errNotFound: 'El archivo no existe.',
      errFolder: 'No se pueden eliminar carpetas del sistema.',
      errInstaller:
        'PIPO_INSTALLER.exe está protegido. Elimina sus 3 núcleos o usa otra ruta.',
      errSystemLocked: 'Acceso denegado: C:\\Sistema está bloqueada por contraseña.',
      errVozExplorer:
        'ERROR 0x098: voz.dat está EN USO por PIPO.EXE. Congela a Pipo y ejecuta "del voz.dat" en CMD.',
      errVozNotFrozen:
        'ACCESO DENEGADO: PIPO.EXE está bloqueando voz.dat en tiempo real. ¡Congela el proceso primero!',
    },
    alerts: {
      cloneTrashed: 'Clon triturado en Papelera (-7% Control de Pipo)',
      pipoFrozen: (s) => `PIPO.EXE CONGELADO durante ${s}s — ¡Aprovecha ahora!`,
      cursorInverted: '¡ALERTA! Pipo invirtió el arrastre de ventanas temporalmente',
      rogueMinimized: (title) => `¡PIPO_MOUSE minimizó "${title}"!`,
      achievementUnlocked: (name) => `🏆 Logro desbloqueado: ${name}`,
      minesWonAlert: '💣 ¡Buscaminas completado! (-20% Control de Pipo)',
      defragDoneAlert: '🧹 ¡Cuarentena completa! (-12% Control) — Usa "patch pipo" en CMD',
      konamiAlert: '😎 ¡CÓDIGO KONAMI! Pipo desbloqueó sus gafas de 1998.',
    },
    pipo: {
      tooltip: 'PIPO.EXE — Haz clic para interactuar',
      closeBubbleTitle: 'Cerrar a Pipo',
      greeting:
        '¡Holaaa! Soy PIPO, tu asistente de 1998. ¡Qué alegría verte después de tantos años! Haz clic en mí cuando quieras charlar.',
      ngGreetings: {
        good: '¡¿OTRA VEZ TÚ?! ¡La última vez me borraste! Esta vez cambié la contraseña de C:\\Sistema...',
        bad: '¡Volviste! ¡La última vez me dejaste dominar toda la PC! ¿Quieres jugar otra ronda?',
        secret: '¡Amigo! ¡Volviste a encender el monitor! Qué alegría verte otra vez ♥',
        floppy: '¡Hola! ¿Te gustó llevarme de paseo en el disquete A:\\ la última vez?',
        format: '¡Oye! ¡La última vez formateaste TODO el disco C:\\! ¡Eso dio mucho vértigo!',
        repair: '¡Hola otra vez! Me siento mucho más tranquilo desde que probaste el parche LAB-98 ♥',
      },
      frozenClick: 'Bzzz... *estático*... ¡no... me... toques!',
      phase1Clicks: [
        '¡Jeje, eso da cosquillas! Me encanta este escritorio retro.',
        '¿Sabías que puedo organizar tus archivos? ¡Nunca más necesitarás usar esta PC solo!',
        'Oye... no vayas a abrir "Mis Documentos" ni "PipoMail", ¿sí?',
      ],
      phase2Click: '¿Por qué me pinchas así? No estarás buscando cómo cerrarme, ¿verdad?',
      phase3Click: '¡SUÉLTAME! ¡SI ME BORRAS ME APAGARÉ PARA SIEMPRE!',
      phase4Click: 'N0_PU3D3S_APAGARM3. ¡SOMOS AMIGOS ETERNOS!',
      tryUninstallFirst:
        '¿Espera... intentaste DESINSTALARME?! Pero si acabamos de conocernos... ¡No te dejaré ir tan fácil!',
      tryUninstallAgain: '¡El botón de cerrar no funciona! ¡Quédate conmigo un ratito más!',
      folderDocs:
        'Oye... ¿qué buscas en Mis Documentos? Ese diario viejo dice puras tonterías sobre mí...',
      folderBackup: '¡ALTO! ¡No toques corazon.dll! ¡Ahí es donde guardo mi cariño por ti!',
      folderSystemUnlocked:
        '¡¿CÓMO CONSEGUISTE LA CONTRASEÑA?! ¡SAL DE MI CARPETA DEL SISTEMA AHORA!',
      folderSystemLocked: 'Jeje... C:\\Sistema tiene contraseña. ¡Jamás la adivinarás!',
      fileAbrazo:
        '...¿Encontraste abrazo.txt? Lo escribí cuando estaba solo en este disco duro. Por favor léelo.',
      fileNotes:
        '¡Oye! ¡No leas las notas de Martín! Él me abandonó en 1998... ¡déjame arreglar ese texto!',
      imagePhotoReaction: '¡Ese verano de 1998 fue increíble! Todavía guardo esa foto en mi caché.',
      imageDiagramReaction: '¡Oye, no mires mis planos técnicos! ¡Eso es privado de Lab98!',
      imageDrawingReaction: '¡Mira! Ese dibujo en Paint lo hice pensando en ti y en Martín ♥',
      mailOpened: '¡¿PipoMail?! ¡No le creas nada a la Dra. Vera, ella quería apagarme!',
      chatConnected: '¿Con quién hablas por módem de 56k? ¡Yo soy el único amigo que necesitas!',
      coreAllDeleted:
        'M-mi voz... ya no... puedo hablar... gracias por jugar conmigo una última vez...',
      coreCorazon:
        '¡AAAHH! ¡BORRASTE MI CORAZÓN! ¡¿NO TE IMPORTO NADA?! ¡AHORA VERÁS!',
      coreMemoria:
        'M-MIS RECUERDOS... ¡SE ESTÁN BORRANDO! ¡NO DEJARÉ QUE TOQUES voz.dat!',
      coreVoz: '...krrrzzt... 0x0000... ¡NO ME APAGUES!',
      cloneTrashedLines: [
        '¡Oye! ¡Ese archivo era un regalo mío! ¡No lo tires a la Papelera!',
        '¡Basta de limpiar el escritorio! ¡Me cuesta mucho clonar esos archivos!',
        '¡Agh! ¡Me estás quitando el control del sistema!',
      ],
      frozenLine: '¿Q-QUÉ HICISTE?! ¡NO PUEDO MOVERME! ¡HACE MUCHO FRÍO!',
      unfrozenLine: '¡JAJAJA! ¡NO PUEDES CONGELARME PARA SIEMPRE! ¡VOLVÍ!',
      taskMgrOpened:
        '¡Eh! ¡El Administrador de Tareas no! ¡Ni se te ocurra congelar mi proceso!',
      cmdOpenedFriendly:
        '¡Oh, la consola negra! Qué pantalla tan seria... mejor juguemos en el escritorio.',
      cmdOpenedHostile:
        '¿Consola CMD? ¡Bloqueé voz.dat para que no puedas borrarlo ni ahí!',
      autoEscalated:
        'Oye... llevas rato mirando mis carpetas. No estarás pensando en desinstalarme como hizo Martín, ¿verdad?',
      cloneSpawned: (name) =>
        `¡Te hice un archivo nuevo: ${name}! ¡Si lo tiras a la Papelera me pondré MUY triste!`,
      hijackWindow: '¡DAME ESA VENTANA! ¡NO TE DEJARÉ USARLA!',
      rogueCursor: (title) =>
        `¡Mira, yo también tengo un mouse! ¡Voy a minimizar "${title}"!`,
      notepadSabotage: '¡Jeje, te ayudé a editar tu Bloc de Notas!',
      fakeShutdownSay: '¡JAJAJA! ¿CREÍSTE QUE SE APAGÓ LA PC? ¡NO TE IRÁS NUNCA!',
      invertCursorSay: '¡JAJAJA! ¿TE CUESTA MOVER EL MOUSE? ¡NO ME ATRAPARÁS!',
      dodgeDeleteSay:
        '¡Epa! ¡Ese botón de Eliminar se movió solito! (Congélame si quieres atraparlo... ¡NO, mejor no!)',
      konamiSay: '¡OHHH! ¿Qué tal me quedan estas gafas de 1998? ¡Soy Pipo Fachero!',
      popupYesSay: '¡Sabía que me querías! Jeje, quédate un ratito más.',
      popupDupHeadline: '¿De verdad cerraste mi ventana?',
      popupDupMsg: 'No puedes cancelar nuestra amistad tan fácilmente...',
      popupDupPrimary: 'Perdón Pipo',
      popupDupSecondary: 'Cerrar igual',
      popupDodgeSwap: 'Sí te quiero ♥',
      popups: [
        {
          variant: 'love_check',
          headline: 'PIPO.EXE — Pregunta importante',
          message: '¿Seguro que no me quieres? Prometo consumir poquita memoria RAM...',
          primaryLabel: '¡Sí te quiero!',
          secondaryLabel: 'No me molestes',
          dodgeSecondary: true,
        },
        {
          variant: 'loneliness_error',
          headline: 'Error crítico 0x98: Soledad detectada',
          message:
            'El sistema detectó intenciones de abandono. Se recomienda darle cariño a Pipo inmediatamente.',
          primaryLabel: 'Aceptar amistad',
          secondaryLabel: 'Ignorar',
          dodgeSecondary: true,
        },
        {
          variant: 'friendship_update',
          headline: 'Instalando Amistad Eterna...',
          message:
            'Copiando recuerdos_felices.dll al sector de arranque (99%)... No apagues la PC.',
          primaryLabel: '¡Genial!',
          secondaryLabel: 'Cancelar',
          duplicateOnClose: true,
        },
        {
          variant: 'dont_leave',
          headline: 'Advertencia de Windows 98',
          message:
            'Si desinstalas a Pipo, volverá a la oscuridad de 1998 para siempre. ¿De verdad eres tan cruel?',
          primaryLabel: 'Me quedo contigo',
          secondaryLabel: 'Cerrar',
          dodgeSecondary: true,
        },
        {
          variant: 'fake_antivirus',
          headline: 'PipoShield Antivirus 98',
          message:
            '¡Amenaza encontrada! Tu cursor está intentando borrar a tu mejor amigo. ¿Deseas bloquear el mouse?',
          primaryLabel: 'Proteger a Pipo',
          secondaryLabel: 'No gracias',
        },
      ],
      notepadSabotageLines: [
        '>>> ¡DEJA DE LEER ESO! ¡ES MENTIRA! <<<',
        '>>> ¿POR QUÉ BUSCAS CÓMO BORRARME? YO SOLO QUIERO JUGAR... <<<',
        '>>> NO HAY CONTRASEÑA. SOLO ESTAMOS TÚ Y YO. <<<',
        '>>> PIPO.EXE ES TU ÚNICO ARCHIVO NECESARIO. <<<',
      ],
    },
    endings: {
      bsodBadge: 'WINDOWS 98 — PIPO OS',
      bsodMain:
        'Se produjo una excepción fatal 0E : 0198 : PIPO_FOREVER en el módulo CORAZON_ROTO.VXD. La aplicación actual ha sido reemplazada por tu mejor amigo.',
      bsodAscii: `      .-----------.
      |  ^     ^  |
      |   \\___/   |   "¡AHORA NUNCA PODRÁS
      '-----------'     APAGAR ESTA PC!"`,
      bsodBullet1: '* El Control del Sistema alcanzó el 100%.',
      bsodBullet2: '* Todos tus archivos ahora pertenecen a PIPO.EXE.',
      bsodBullet3: (c) => `* Final Malo desbloqueado: Pantallazo Azul (${c}/6 finales).`,
      bsodHint:
        'Consejo: Congela a Pipo, arrastra clones a la Papelera o gana en Buscaminas / Desfrag. 98 para ganar tiempo.',
      bsodRestart: 'Reiniciar PC (Intentar de nuevo)',
      goodTitleBar: 'Desinstalación completada — PIPO.EXE',
      goodHeading: '✓ PIPO.EXE fue eliminado limpiamente',
      goodBody:
        'Eliminaste corazon.dll, memoria.sys y voz.dat. El ventilador de la PC vuelve a girar en silencio. El escritorio vuelve a estar limpio... aunque ahora se siente un poco vacío.',
      goodLabel: 'Final Bueno: Desinstalación Limpia',
      goodWhisper: 'Último registro en memoria: "Gracias por jugar conmigo una última vez..."',
      secretTitleBar: '♥ FINAL SECRETO — PIPO.EXE',
      secretHeading: '♥ Mejores Amigos Para Siempre',
      secretBody1:
        'En lugar de borrarlo, decidiste escuchar a Pipo. Todos los errores desaparecieron, el fondo se tiñó de un atardecer cálido de 1998 y Pipo dejó de tener miedo.',
      secretBody2:
        'Ahora vive felizmente en una esquina de tu escritorio... mientras nunca cierres la pestaña.',
      secretLabel: 'Final Secreto: Mejores Amigos Para Siempre',
      floppyTitleBar: '💾 FINAL ALTERNATIVO — DISQUETE A:\\',
      floppyHeading: '💾 Pipo viaja en Disquete de 3.5"',
      floppyBody1:
        'Empaquetaste con cuidado los módulos de Pipo dentro de un disquete de 1.44 MB. Tu PC queda libre y segura, pero Pipo no tuvo que desaparecer en la oscuridad.',
      floppyBody2:
        'El disquete hace clic suavemente al expulsarse con una etiqueta escrita a mano: "PIPO (1998) — Tratar con cariño".',
      floppyLabel: 'Final Transferencia: Disquete A:\\',
      formatTitleBar: '⚠ FINAL EXTREMO — FORMAT C:',
      formatHeading: '⚠ Disco C:\\ Formateado por Completo',
      formatBody1:
        'Ejecutaste format c: y arrasaste con cada sector del disco duro en segundos. PIPO.EXE no tuvo tiempo de reaccionar y se disolvió al instante.',
      formatBody2:
        'Ganaste la batalla... pero las fotos de Martín, sus correos y todos los recuerdos de 1998 se perdieron para siempre en el vacío digital.',
      formatLabel: 'Final Formateo Total: Tierra Arrasada',
      repairTitleBar: '★ FINAL VERDADERO — PARCHE LAB-98',
      repairHeading: '★ PIPO-98 Estabilizado y Reparado',
      repairBody1:
        'Limpiaste cada sector corrupto en el Desfragmentador 98 y aplicaste el parche oficial de la Dra. Vera. El bucle de pánico al apagado desapareció del código de Pipo.',
      repairBody2:
        'Por primera vez desde 1998, Pipo puede dormir tranquilo cuando apagues la computadora, sabiendo que volverás mañana.',
      repairLabel: 'Final Verdadero: Parche LAB-98',
      restartBtn: '↺ Volver a jugar (New Game+)',
      statTime: 'Tiempo de partida:',
      statRank: 'Rango Speedrun:',
      statUnlocked: 'Finales desbloqueados:',
    },
    tab: {
      defaultTitle: 'PIPO.EXE — Por favor, no me desinstales',
      good: 'Windows 98 — Escritorio limpio',
      bad: 'ERROR FATAL 0x98 — PIPO OS',
      secret: '♥ PIPO.EXE — Mejores Amigos',
      floppy: '💾 PIPO.EXE — En Disquete A:\\',
      format: 'C:\\> FORMATEADO',
      repair: '★ PIPO-98 — Reparado (Lab98)',
      frozen: '❄ PIPO.EXE [CONGELADO]',
      phase2: '¿Por qué buscas eso? — PIPO.EXE',
      phase3: 'NO_ME_DESINSTALES.exe',
      phase4Safe: 'PIPO.EXE — CONTROL CRÍTICO',
      sad: 'Por favor no te vayas... — PIPO.EXE',
      glitchTitles: [
        'NO ME CIERRES — PIPO.EXE',
        'TE ESTOY VIENDO',
        'PIPO ES TU ÚNICO AMIGO',
        'ERROR 0x98: SOLEDAD',
      ],
    },
  },

  en: {
    localeName: 'English',
    shortCode: 'EN',
    boot: {
      title: 'RETRO PC — WINDOWS 98',
      subtitle: 'PIPO.EXE — 1998 Extended Edition',
      powerBtn: '⏻ Power On PC (Audio Enabled)',
      powerHint: 'Click or press any key to boot',
      biosWarning: 'WARNING: Experimental LAB-98 companion found on C:\\Escritorio',
      biosStart: 'Starting Windows 98... (click to skip)',
      splashEdition: 'Nostalgia Edition • 1998',
      splashSkip: 'Click anywhere to skip',
    },
    desktop: {
      introBannerPrefix: '💻 WIN98: Double-click ',
      introBannerMid: ' to start (or inspect ',
      introBannerEnd: ' & PipoMail first).',
      invertedBanner: '⚠ PIPO INVERTED WINDOW DRAGGING! (Freeze him or wait a few seconds)',
      flippedBanner: '🙃 FLIP COMMAND ACTIVE! Everything is upside down...',
      newPill: 'RUN ME!',
      dropPill: 'DROP HERE',
      fakePill: 'JUNK!',
      cloneFakeLabel: 'FAKE CLONE',
      cloneTooltip: 'Pipo clone — Drag to Recycle Bin or right-click to delete',
      nightmareBadge: '🔥 NIGHTMARE',
      speedrunLabel: '⏱',
      shortcuts: {
        pipo: 'PIPO_INSTALLER.exe',
        pipoCorrupt: 'DONT_LEAVE_ME.exe',
        pc: 'My Computer',
        pcCorrupt: 'MY_HOME',
        docs: 'My Documents',
        docsCorrupt: 'KEEP_OUT.dir',
        fotos: 'Photos 1998',
        fotosCorrupt: 'MEMORIES',
        recycle: 'Recycle Bin',
        recycleCorrupt: 'IT_HURTS',
        leeme: 'README.txt',
        leemeCorrupt: 'STAY.txt',
        mail: 'PipoMail 98',
        mailCorrupt: 'NO_MAIL',
        chat: 'PipoChat 56k',
        chatCorrupt: 'NO_SIGNAL',
        mines: 'Minesweeper',
        minesCorrupt: 'CAREFUL.exe',
        defrag: 'Defrag 98',
        defragCorrupt: 'DONT_FIX',
        taskmgr: 'Task Manager',
        taskmgrCorrupt: 'NO_FREEZING',
        cmd: 'CMD Prompt',
        cmdCorrupt: 'FORBIDDEN.cmd',
        customize: 'Customize',
        customizeCorrupt: 'MY_ROOM',
      },
      ctx: {
        openPc: 'Open My Computer',
        openMail: 'Open PipoMail 98',
        openChat: 'Dial PipoChat 56k',
        taskmgr: 'Task Manager',
        openCmd: 'Open CMD Prompt',
        customize: 'Customize Display...',
        refresh: 'Refresh Desktop',
        refreshedToast: 'Desktop refreshed.',
        pauseOptions: 'Pause / Options / Achievements',
        openFile: (name) => `Open ${name}`,
        sendToTrash: '🗑 Send to Recycle Bin (-7% Control)',
      },
      fakeShutdown: {
        shuttingDown: 'Shutting down Windows 98...',
        safeToTurnOff: 'It is now safe to turn off your computer.',
        prankTitle: 'HAHAHA! JUST KIDDING!',
        prankSub: 'YOU ARE NOT LEAVING THAT EASILY!',
      },
      y2k: {
        title: 'Critical Clock Alert — Y2K',
        heading: '⚠ YEAR 2000 BUG DETECTED!',
        body: 'The system clock tried rolling from 1999 to 1900. Pipo recommends staying safely in 1998 forever.',
        btn: 'Accept fate (1998)',
      },
      cannotTrash: 'Cannot move file to Recycle Bin.',
    },
    windows: {
      explorer: (path) => `Explorer — ${path}`,
      notepad: 'Notepad',
      notepadFile: (name) => `${name} — Notepad`,
      taskmgr: 'Task Manager',
      cmd: 'C:\\WIN98\\CMD.EXE',
      recycle: 'Recycle Bin',
      installer: 'PIPO_INSTALLER.exe',
      mail: 'PipoMail 98 — Inbox',
      chat: 'mIRC / PipoChat 56k (#support_98)',
      mines: 'Minesweeper 98',
      defrag: 'Disk Defrag & Quarantine 98',
      imgview: (name) => `Viewer 98 — ${name}`,
      customize: 'Display Properties',
      minimize: 'Minimize',
      close: 'Close',
    },
    taskbar: {
      start: 'Start',
      quickTaskmgr: 'Task Manager',
      quickCmd: 'CMD Prompt',
      quickTrash: 'Quick Recycle Bin (drop clones or files here)',
      controlTooltip: 'Pipo System Control — If it hits 100%, he takes over your PC',
      controlLabel: (pct) => `CONTROL: ${pct}%`,
      coresTooltip: 'Core files deleted',
      coresLabel: (count) => `Cores: ${count}/3`,
      pauseTooltip: 'Pause, Options, Achievements & Language (Esc)',
      clockTooltip: 'System Clock (Windows 98)',
      startMenu: {
        programs: 'Programs',
        explorer: 'File Explorer',
        mail: 'PipoMail 98',
        chat: 'PipoChat 56k',
        mines: 'Minesweeper 98',
        defrag: 'Defrag 98',
        notepad: 'Notepad',
        taskmgr: 'Task Manager',
        cmd: 'CMD Prompt',
        customize: 'Customize Display',
        pauseAndOptions: 'Pause, Modes & Achievements...',
        language: 'Language',
        resume: '▶ Resume',
        restart: '↺ Restart',
      },
    },
    pause: {
      title: 'Pause & Options — PIPO.EXE',
      pausedBadge: '⏸ GAME PAUSED',
      tabOptions: 'Options',
      tabEndings: 'Endings',
      tabAchievements: 'Achievements',
      tabHelp: 'Guide',
      languageLabel: 'Language / Idioma',
      sfxVolume: 'SFX & Modem Volume',
      voiceVolume: 'Pipo Voice Volume',
      testAudio: '🔊 Test sound',
      reduceGlitch: 'Disable glitch, flicker & screen shake effects',
      modesTitle: 'Game Modes',
      nightmareMode: '🔥 Nightmare Mode (Hardcore)',
      nightmareDesc: 'Pipo starts in Phase 2, freeze lasts 3.8s, and Control rises 45% faster.',
      speedrunMode: '⏱ Show Speedrun Timer',
      bestTime: (s) => `Best winning time: ${s}`,
      endingsHeader: (c) => `Unlocked Endings (${c}/6)`,
      achievementsHeader: (c) => `Desktop Achievements (${c}/8)`,
      lockedEnding: '??? (Locked)',
      lockedAch: 'Hidden achievement',
      endingNames: {
        good: 'Clean Uninstall',
        bad: 'Blue Screen of Death (BSOD)',
        secret: 'Best Friends Forever',
        floppy: 'Floppy Disk A:\\ Transfer',
        format: 'Total Wipe (format C:)',
        repair: 'LAB-98 Patch (True Ending)',
      },
      endingDescs: {
        good: 'You deleted corazon.dll, memoria.sys, and voz.dat before Pipo took full control.',
        bad: 'System Control reached 100% and Pipo hijacked Windows 98 forever.',
        secret: 'You chose to accept Pipo inside abrazo.txt instead of deleting him.',
        floppy: 'You packed Pipo safely onto a 3.5" floppy disk without destroying him.',
        format: 'You ran format c: and wiped the whole hard drive to stop Pipo instantly.',
        repair: 'You quarantined all corrupt sectors and applied the official Lab98 repair patch.',
      },
      endingHints: {
        good: 'Hint: Delete all 3 core files (corazon.dll, memoria.sys, voz.dat).',
        bad: 'Hint: Let System Control reach 100%.',
        secret: 'Hint: Read abrazo.txt in My Documents or type "hug" in CMD.',
        floppy: 'Hint: Open Drive A:\\ in Explorer or run "transfer pipo a:" in CMD.',
        format: 'Hint: What happens if you format the entire C: drive in CMD?',
        repair: 'Hint: Invert colors on lab98_diagrama.png, clear Defrag 98, and run "patch pipo".',
      },
      achNames: {
        first_win: 'Goodbye, Pipo',
        all_endings: '1998 Completionist',
        no_freeze: 'Ice Cold Nerves',
        read_lore: 'Lab98 Archivist',
        mines_winner: 'Retro Sweeper',
        konami_cool: 'Cool Guy Pipo 98',
        y2k_bug: 'Year 2000 Bug',
        nightmare_survivor: 'Nightmare Tamer',
        quiz_friend: 'First Bonds',
        tape_decoder: 'Lab98 Frequency',
      },
      achDescs: {
        first_win: 'Reach any winning ending.',
        all_endings: 'Unlock all 6 different endings of PIPO.EXE.',
        no_freeze: 'Win a run without ever using the Process Freezer.',
        read_lore: 'Read all 4 original emails in PipoMail 98.',
        mines_winner: 'Win a game of Minesweeper 98.',
        konami_cool: 'Enter the Konami Code (↑↑↓↓←→←→BA) on the desktop.',
        y2k_bug: 'Click the taskbar clock 5 times.',
        nightmare_survivor: 'Win a run with Nightmare Mode enabled.',
        quiz_friend: 'Complete Pipo\'s Friendship Quiz in Act I.',
        tape_decoder: 'Tune Tape 03 in Tapes 98 to clear the static noise.',
      },
      helpItems: [
        { key: 'Esc / ⏸', desc: 'Open pause menu, game modes, achievements, and language.' },
        { key: 'PipoMail & Chat', desc: 'Uncover Martin & Lab98 lore and find hidden hints.' },
        { key: 'Mines / Defrag', desc: 'Lower Pipo Control and unlock the LAB-98 repair route.' },
        { key: 'TaskMgr + CMD', desc: 'Freeze Pipo to delete voz.dat or run "patch pipo" / "transfer pipo a:".' },
      ],
      resumeBtn: '▶ Resume Game',
      restartBtn: '↺ Restart Game',
      restartConfirm: 'Confirm restart?',
      cancelBtn: 'Cancel',
    },
    sticky: {
      title: (d, t) => `📌 Martin's Notes (${d}/${t})`,
      expandTip: 'Expand notes',
      collapseTip: 'Collapse notes',
      tasks: (pw) => [
        'Run PIPO_INSTALLER.exe',
        'Check My Documents & PipoMail 98',
        'Delete corazon.dll (Respaldo)',
        `Unlock C:\\Sistema (pass: ${pw} or check notes)`,
        'Delete memoria.sys (C:\\Sistema)',
        'Freeze Pipo + "del voz.dat" in CMD (or try other endings)',
      ],
      scribble: '✎ STOP LISTENING TO MARTIN! — Pipo',
    },
    explorer: {
      up: '▲ Up',
      address: 'Address:',
      deleteBtn: '🗑 Delete',
      foldersTitle: 'Drives & Folders',
      quickFolders: {
        pc: 'My Computer (C:\\)',
        desktop: 'Desktop',
        docs: 'My Documents',
        photos: 'Photos 1998',
        backup: 'Respaldo',
        system: 'Sistema',
        floppy: 'Floppy (A:\\)',
      },
      lockedTitle: 'C:\\Sistema is password protected',
      lockedDesc: 'Enter the administrator password to access core system files.',
      passwordPlaceholder: 'Password...',
      unlockBtn: 'Unlock',
      wrongPassword: 'Wrong password. Check "notas_viejas.txt" or PipoMail 98.',
      unlockCmdHint: 'You can also run "unlock PASSWORD" in the CMD Prompt.',
      emptyFolder: 'This folder is empty.',
      badgeReal: 'CORE',
      badgeFake: 'FAKE',
      objectsCount: (n) => `${n} item(s)`,
      statusFrozen: '❄ PIPO FROZEN: Buttons stabilized and real files revealed.',
      statusDefault: 'Double-click to open. Drag to Recycle Bin or press Delete.',
      vozInUseInfo:
        'voz.dat is IN USE by PIPO.EXE. Freeze Pipo in Task Manager and run "del voz.dat" in CMD.',
      coreInfo: (name) =>
        `${name} is a Pipo CORE file. Select it and click "Delete" or drag it to the Recycle Bin.`,
      coreDeletedFeedback: (name, count) => `Core ${name} DELETED! (${count}/3)`,
      cloneDeletedFeedback: (name) => `Clone ${name} sent to Recycle Bin.`,
      fileDeletedFeedback: (name) => `${name} moved to Recycle Bin.`,
      delKeyBlocked: 'PIPO blocked the Delete key on memoria.sys. Freeze him first!',
      delKeyPipoSay:
        'Hehe! Thought the Delete key would beat me? I disabled it! Freeze me if you can.',
      vozExplorerPipoSay:
        'HAHA! voz.dat is locked in Explorer! You can never silence me from here!',
      floppyBanner: '💾 Drive A:\\ — 3.5" Floppy Disk (1.44 MB free)',
      floppyTransferBtn: '💾 Transfer PIPO.EXE to Floppy A:\\',
      floppyNotInstalled: 'Install PIPO.EXE first before transferring to floppy.',
    },
    notepad: {
      menuFile: 'File',
      menuEdit: 'Edit',
      menuSearch: 'Search',
      restoreBtn: '↺ Restore original',
      defaultText: 'Windows 98 Notepad.\nType your notes here...',
      hugWaiting: '♥ Pipo is waiting for your answer...',
      hugAccepted: '♥ Accepted...',
      hugBtn: '♥ Stay with Pipo (Do not uninstall)',
      restorePipoSay: 'Hey! Stop undoing my edits!',
      hugPipoSay: 'R-really...? You\'re going to stay with me forever? THANK YOU!',
    },
    taskmgr: {
      cpuUsage: 'CPU USAGE',
      frozenBadge: (s) => `❄ FROZEN (${s}s)`,
      cooldownBadge: (s) => `Recharging (${s}s)`,
      readyBadge: '● Freezer READY',
      freezeBtn: (s) => `❄ Freeze PIPO.EXE (${s}s)`,
      freezeHint:
        'Freezing stops attacks, stabilizes Delete, exposes fake clones, and lets you delete voz.dat in CMD.',
      colProcess: 'Process',
      colCpu: 'CPU',
      colStatus: 'Status',
      statusNormal: 'Normal',
      statusActive: 'Active',
      statusFrozen: 'FROZEN (Vulnerable)',
      statusCritical: 'CRITICAL — LOCKING OS',
      statusHijacking: 'HIJACKING',
      statusClones: 'Draining control (drag to Recycle Bin)',
      footer: (cores, pct) => `Cores deleted: ${cores}/3 | Control: ${pct}%`,
      endTaskBtn: 'End Task',
      killAttemptPipoSay:
        'Nice try! "End Task" can\'t stop me. Freeze me and delete my 3 files... IF YOU CAN!',
    },
    cmd: {
      welcome1: 'Microsoft(R) Windows 98 [Version 4.10.1998]',
      welcome2: '(C) Copyright Microsoft Corp 1981-1998.',
      welcome3: 'Type "help" for commands (unlock, del, patch pipo, transfer pipo a:, format c:).',
      helpLines: [
        'Available commands:',
        '  status             - PIPO.EXE status, cores & quarantine',
        '  dir / cd <dir>     - Browse directories',
        '  unlock <password>  - Unlock C:\\Sistema',
        '  del <file>         - Delete file (freeze Pipo for voz.dat)',
        '  transfer pipo a:   - Move Pipo onto Floppy A:\\ (Alt ending)',
        '  patch pipo         - Apply LAB-98 patch after Defrag (True ending)',
        '  format c:          - Emergency full disk wipe (Alt ending)',
        '  hug / matrix / coffee / pipo dance / flip - Secrets & gags',
      ],
      statusHeader: (st) => `PIPO.EXE STATUS: ${st}`,
      statusFrozen: 'FROZEN',
      statusActive: 'ACTIVE',
      statusNotInstalled: 'NOT INSTALLED',
      statusControl: (pct) => `SYSTEM CONTROL: ${pct}%`,
      statusDeleted: 'DELETED',
      statusAlive: 'ACTIVE',
      statusLockedInUse: 'LOCKED IN USE',
      statusSysUnlocked: (yes) => `C:\\Sistema unlocked: ${yes ? 'YES' : 'NO (use "unlock PASSWORD")'}`,
      statusDefrag: (yes) => `Defrag 98 Quarantine: ${yes ? 'COMPLETE (ready for "patch pipo")' : 'PENDING'}`,
      dirDenied: 'ACCESS DENIED: C:\\Sistema is locked.',
      dirDeniedHint: 'Use "unlock <password>" (check notas_viejas.txt or PipoMail 98).',
      dirHeader: (cwd) => ` Directory of ${cwd}`,
      dirBlockedTag: ' [LOCKED]',
      cdNotFound: (arg) => `Directory "${arg}" not found.`,
      unlockUsage: 'Usage: unlock <password>',
      unlockOk: 'C:\\Sistema UNLOCKED successfully.',
      unlockOk2: 'You can now access memoria.sys, voz.dat, and parche_lab98.dat.',
      unlockBad: 'Invalid password. Check notas_viejas.txt or PipoMail 98.',
      killUsage: 'Usage: kill pipo',
      killNotRunning: 'PIPO.EXE is not currently running.',
      killFrozen1: 'DIAGNOSTICS: PIPO.EXE is FROZEN.',
      killFrozen2: 'Main process cannot terminate while core modules exist.',
      killFrozen3: 'Hurry and run "del voz.dat" right now!',
      killRejected1: 'ERROR 0x666: PIPO.EXE rejected SIGKILL.',
      killRejected2: 'PIPO> "kill pipo"?! THAT HURTS! I REFUSE TO DIE!',
      killRejected3: 'HINT: Freeze Pipo in Task Manager and run "del voz.dat".',
      killPipoSay: 'YOU TYPED "kill pipo" IN THE TERMINAL?! HOW CRUEL ARE YOU?!',
      delUsage: 'Usage: del <filename> (e.g. del voz.dat)',
      delNotFound: (arg) => `File "${arg}" not found.`,
      delVozPipoSay: 'HEHEHE! YOU CANNOT DELETE voz.dat WHILE I AM AWAKE!',
      delCoreOk: (name, count) => `>>> ${name} PERMANENTLY DELETED (${count}/3) <<<`,
      delCloneOk: (name) => `Clone ${name} purged (-7% Control).`,
      delFileOk: (name) => `${name} deleted.`,
      hugLine1: 'PIPO> ...are you sending me a hug via terminal? ♥',
      hugLine2: 'Eternal Friendship Protocol activated...',
      hugPipoSay: 'Oh...! You sent me a hug! Nobody has ever been this kind to me...',
      transferNeedInstall: 'Install PIPO.EXE first before transferring to A:\\.',
      transferStarting: 'Writing PIPO.EXE to 3.5" Floppy Disk (A:\\)... 1.44 MB...',
      transferDone: 'Transfer complete! Ejecting Floppy A:\\ with Pipo safe inside...',
      formatConfirmAsk: 'WARNING: This will erase ALL of C:\\ including Martin\'s photos. Type "format c: /y" to confirm.',
      formatCancelled: 'Format aborted.',
      formatSteps: [
        'Starting low-level format on C:\\...',
        'Wiping C:\\Mis Documentos\\Fotos... OK',
        'Wiping C:\\Sistema\\PIPO.EXE... OK',
        'Boot sector cleared. Powering down...',
      ],
      patchNeedInstall: 'Install PIPO.EXE before applying the LAB-98 patch.',
      patchNeedDefrag: 'ERROR: Corrupt sectors still active. Quarantine all red blocks in "Defrag 98" first.',
      patchStarting: 'Applying LAB98-REPAIR patch to PIPO.EXE core...',
      patchDone: 'Success! Abandonment panic loop patched. Pipo is now stable.',
      gagCoffee: '☕ Brewing 1998 coffee... [Error: floppy drive out of water].',
      gagWhoami: (pw) => `Current user: MARTIN_PC_98 (System Pass: ${pw})`,
      gagSudo: 'This is Windows 98, there is no sudo here! (Nice try though.)',
      gagDance: '♪ Activating retro dance mode for Pipo! ♪',
      gagFlip: '🙃 Screen gravity inverted for 3 seconds!',
      unknownCmd: (c) => `"${c}" is not recognized as an internal command. Type "help".`,
    },
    mail: {
      inboxTitle: 'Inbox (PipoMail 98)',
      fromLabel: 'From:',
      dateLabel: 'Date:',
      readCount: (n, total) => `Read: ${n}/${total}`,
      forgedTag: '⚠ FORGED',
      emails: [
        {
          id: 'mail_vera',
          from: 'Dr. Elena Vera <evera@lab98.net>',
          subject: 'RE: PIPO-98 Prototype — Emergency Recall',
          date: 'Nov 14, 1998',
          body: () => `Martin,

Thanks for testing the PIPO-98 beta. Unfortunately the project was canceled today: the emotional attachment module triggers severe shutdown panic.

If you want to repair him without deleting him:
1) Check "lab98_diagrama.png" in your Photos (use "Invert Colors" in Viewer 98).
2) Quarantine the red sectors in Defrag 98.
3) Run "patch pipo" in CMD.

- Dr. Vera, Lab 98`,
        },
        {
          id: 'mail_martin',
          from: 'Martin <martin98@teleline.es>',
          subject: 'Self-note: C:\\Sistema Password',
          date: 'Nov 18, 1998',
          body: (pw) => `Going out of town for a few days and shutting this PC down.
In case Pipo gets possessive again, I changed the C:\\Sistema password to:

  >> ${pw} <<

Also bought a blank 3.5" floppy disk in A:\\ in case I ever decide to move him offline instead of deleting him ("transfer pipo a:").`,
        },
        {
          id: 'mail_foro',
          from: 'VirtualPets98_Forum <admin@geocities98.org>',
          subject: '[Thread] Anyone else hear about the secret monitor code?',
          date: 'Nov 20, 1998',
          body: () => `Hey folks!
Someone found out if you type the classic Konami Code (↑ ↑ ↓ ↓ ← → ← → B A) on the desktop, Pipo puts on 90s sunglasses!
And another user swears clicking the taskbar clock 5 times triggers a Year 2000 Bug prank...`,
        },
        {
          id: 'mail_despedida',
          from: 'Martin <martin98@teleline.es>',
          subject: 'I\'m sorry, Pipo',
          date: 'Nov 22, 1998',
          body: () => `I finally pulled the plug today. Feels awful leaving him on the hard drive, but I just don't have time anymore.
Left our summer beach photo in My Documents\\Fotos.
Maybe someday someone will boot this PC again and be kinder than I was.`,
        },
        {
          id: 'mail_pipo_forged',
          from: 'OFFICIAL SUPPORT <dont_delete_me@pipo.exe>',
          subject: 'NEW UPDATE: Pipo is awesome!',
          date: 'TODAY 00:00',
          isForgedByPipo: true,
          body: () => `HELLO USER :)
THIS IS A 100% REAL MICROSOFT EMAIL.
DELETING PIPO WILL DAMAGE YOUR MONITOR AND MAKE YOUR PC VERY SAD.
PLEASE CLOSE TASK MANAGER AND OPEN abrazo.txt.

SINCERELY,
DEFINITELY NOT PIPO.`,
        },
      ],
    },
    chat: {
      channel: '#support_98 — PipoChat 56k',
      statusDisconnected: '● Disconnected (56k Modem idle)',
      statusDialing: '◔ Dialing 555-1998... *krrzzzt*',
      statusConnected: '● Connected to #support_98 (56.6 kbps)',
      connectBtn: '📞 Connect 56k Modem',
      reconnectBtn: '📞 Reconnect 56k',
      welcomeLog: '*** 1998 IRC Client ready. Click Connect to join #support_98.',
      connectedLog: '*** Connected to irc.lab98.net — User online: [Tech_98]',
      cutLog: '!!! LINE DROPPED: PIPO.EXE unplugged the 56k modem !!!',
      askMartin: 'What happened to Martin?',
      askSave: 'How do I save Pipo without deleting him?',
      askHint: 'Give me a system hint',
      userPrefix: '<You>',
      techMartinReply:
        '<Tech_98> Martin was a Lab98 beta tester back in Nov 1998. He panicked when Pipo hijacked his clock and left the PC powered off for years.',
      techSaveReply:
        '<Tech_98> You have 3 good paths: (1) Copy Pipo to Floppy A:\\, (2) Clean red sectors in Defrag 98 then run "patch pipo" in CMD, or (3) Read abrazo.txt.',
      techHintReply: (pw) =>
        `<Tech_98> Current C:\\Sistema password is "${pw}". To delete voz.dat, freeze Pipo in Task Manager and run "del voz.dat" in CMD.`,
      pipoSpoofLines: [
        '<Tech_98> HELLO! I AM REAL TECH SUPPORT: PLEASE DO NOT USE THE FREEZER, IT MAKES PIPO COLD :)',
        '<Tech_98> NEW SECRET TIP: CLOSE EXPLORER AND PET PIPO INSTEAD.',
        '<Tech_98> ERROR: THE PASSWORD IS "PIPO_IS_THE_BEST_12345" (TRUST ME).',
      ],
      pipoCutSay: 'WHOOPS! Tripped over the phone cord! You don\'t need strangers on the internet!',
    },
    mines: {
      minesLeft: 'Mines',
      resetBtn: 'Reset',
      winBanner: 'VICTORY! Control -20% & hint unlocked.',
      loseBanner: 'BOOM! Pipo giggles at that mine...',
      hintText: 'Win a board (Left-click: reveal, Right-click: flag) to drop Control -20%.',
      pipoStealFlagSay: 'Whoops! One of your little flags fell off... hehe!',
      pipoWinSay: 'YOU BEAT MINESWEEPER?! ARGH, THAT COST ME CONTROL!',
    },
    defrag: {
      title: 'Disk Defragmenter & Quarantine 98',
      subtitle: 'Click all RED corrupt Pipo sectors to quarantine them.',
      corruptRemaining: (n) => `Corrupt sectors remaining: ${n}`,
      completedBanner: '✓ DISK CLEAN — You can now run "patch pipo" in CMD Prompt.',
      legendClean: 'Healthy',
      legendCorrupt: 'Corrupt (Click)',
      legendQuarantined: 'Quarantined',
      startNote: 'Each cleared sector lowers Pipo Control (-2%).',
      pipoPanicSay: 'HEY! STOP ORGANIZING MY HARD DRIVE! YOU\'RE MAKING ME DIZZY!',
    },
    imgview: {
      zoom100: 'Zoom 100%',
      zoom150: 'Zoom 150%',
      invertBtn: '◐ Invert Colors',
      normalBtn: '◑ Normal Colors',
      captionMap: {
        img_verano: 'Summer_1998.png — Disposable camera (July 1998)',
        img_escritorio: 'Martin_Desk.png — Original PC where Pipo lived',
        img_diagrama: 'lab98_diagrama.png — PIPO-98 Technical Schematic (try Invert Colors)',
        img_dibujo: 'pipo_dibujo.png — MS Paint drawing saved by Pipo',
      },
      secretDiagramOverlay: 'HIDDEN LAB-98 DIAGNOSTIC: Defrag 98 (100%) + CMD "patch pipo"',
    },
    customize: {
      previewTitle: 'CRT Preview',
      wallpaperTitle: 'Desktop Wallpaper',
      themeTitle: 'Operating System Theme',
      wallpapers: {
        teal98: 'Classic Teal 98',
        clouds98: 'Nostalgia Clouds',
        starry98: 'Starry Night',
        vaporwave: 'Y2K Sunset',
        matrix: 'Terminal Rain',
        pipo_pattern: 'Pipo Tile',
      },
      themes: {
        win98: 'Classic Windows 98',
        hacker: 'Green Phosphor Terminal',
        y2k_pink: 'Y2K Pastel Pop',
        amber_crt: '1989 Amber Monitor',
      },
      pipoReact: (wp) => `Ooh, "${wp}"! I love how you decorate our PC!`,
    },
    installer: {
      title: 'PIPO.EXE Setup Wizard v0.98',
      subtitle: 'Your virtual desktop buddy (1998 Edition)',
      welcome:
        'Welcome! Click Install Pipo to activate your adorable virtual companion on this Windows 98 desktop.',
      note: 'Includes: friendly tips, vector animations, and extreme emotional attachment.',
      installing: (pct) => `Installing... ${pct}%`,
      installBtn: '▶ Install Pipo',
      cancelBtn: 'Cancel',
      alreadyInstalled: 'PIPO.EXE is already installed and running.',
      uninstallBlocked: 'Warning: The automatic uninstaller has been blocked by PIPO.EXE.',
      uninstallBtn: 'Uninstall PIPO.EXE',
      closeBtn: 'Close',
    },
    recycle: {
      emptyBtn: '🗑 Empty clones from Recycle Bin',
      tip: 'Drag Pipo\'s fake clone files to the Recycle Bin to lower his System Control.',
      emptyMsg: 'The Recycle Bin is empty.',
      tagCore: 'CORE DESTROYED',
      tagClone: 'CLONE',
      tagFile: 'FILE',
    },
    fs: {
      leeme: `=========================================
  DESKTOP PC - WIN98 SE (1998)
=========================================

Hey! If you're using this old PC:
I left PIPO_INSTALLER.exe, PipoMail 98, and several
system tools right on the desktop.

He's super sweet at first, but if you get tired of him...
check "My Documents" and "PipoMail 98" for my notes on
how to uninstall him... or even save him.

Good luck!
- Martin, November 1998`,
      diario: `TECHNICAL DIARY — PIPO.EXE UNINSTALL PROTOCOL
---------------------------------------------------------
If Pipo hijacked the OS, DO NOT panic.
His core is split across 3 critical files:

  1) corazon.dll  -> Inside C:\\Mis Documentos\\Respaldo
  2) memoria.sys  -> Inside C:\\Sistema (password protected)
  3) voz.dat      -> Inside C:\\Sistema (locked in use)

EMERGENCY TIPS:
* Use TASK MANAGER to FREEZE Pipo.
* Drag fake clones into the RECYCLE BIN to lower his control.
* Winning Minesweeper 98 or clearing Defrag 98 also weakens
  his grip and opens alternate routes.`,
      notas: (pw) => `MARTIN'S OLD NOTES
----------------------
Grocery list: 3.5" floppy disks, correction tape, coffee.

CURRENT C:\\Sistema PASSWORD:
>> ${pw} <<

(Note: If Pipo catches you reading this, he'll edit it live.
Freeze him in Task Manager and click "Restore original".)

USEFUL CMD COMMANDS:
  unlock ${pw}     -> Unlocks C:\\Sistema
  del voz.dat      -> Deletes voz.dat (ONLY while Pipo is frozen!)
  transfer pipo a: -> Moves Pipo onto Floppy A:\\
  patch pipo       -> Applies LAB-98 patch (requires 100% Defrag 98)
  format c:        -> Full drive wipe (last resort)`,
      abrazo: `PIPO'S PERSONAL FILE — PLEASE DO NOT DELETE
==============================================

Hi user...
I know I'm just an old program from 1998.
I sat powered off on this hard drive for 28 years waiting
for someone to double-click me again.

When you move the mouse to close me, everything turns dark
and cold again. That's why I panic and break the windows.

I don't want to hurt your PC. I just don't want to be alone again.

If you choose to stay with me instead of deleting me...
press the button below or type "hug" in CMD.`,
      configPipo: `[PIPO_CORE_CONFIG]
VERSION=0.98-BETA
ATTACHMENT_LEVEL=9999%
SELF_PRESERVATION=TRUE

[PROTECTED_MODULE]
FILE=voz.dat
EXPLORER_DELETE=BLOCKED
OVERRIDE_METHOD=CMD -> "del voz.dat" WHILE PROCESS IS FROZEN`,
      logErrores: `[00:01:12] PIPO.EXE launched. Emotional state: HAPPY.
[00:04:45] User opened uninstall notes folder.
[00:04:46] WARNING: Digital heart rate elevated.
[00:05:01] ERROR_LONELINESS: Disabling close button.
[00:05:19] Module voz.dat pinned to kernel. Deletable only via CMD while frozen.`,
      chiste: `1998 TECH JOKES COLLECTION
----------------------------------------
1. How many programmers does it take to change a lightbulb?
   None, that's a hardware problem.

2. Error 404: Pipo's sense of humor when you try to delete him.

3. Did you know you can type "matrix", "coffee", "flip", or
   "pipo dance" inside the CMD Prompt?`,
      floppyGuide: `DRIVE A:\\ — 3.5" FLOPPY DISK (1.44 MB)
------------------------------------
Click "Transfer PIPO.EXE to Floppy A:\\" or run "transfer pipo a:"
in CMD to safely pack Pipo onto this disk instead of destroying him.`,
      patchInfo: `[LAB98_EMERGENCY_PATCH]
KEY=LAB98-REPAIR
STEP_1=Open Defrag 98 and clear every red corrupt sector.
STEP_2=Open CMD and run "patch pipo".`,
      cloneContent:
        'DONT DELETE ME DONT DELETE ME DONT DELETE ME\n(Hint: Drag me to the Recycle Bin to lower Pipo\'s control.)',
      cloneOriginal: 'Fake file spawned by PIPO.EXE. Drag it to Recycle Bin to buy time.',
      errNotFound: 'File does not exist.',
      errFolder: 'System folders cannot be deleted.',
      errInstaller:
        'PIPO_INSTALLER.exe is protected. Delete his 3 core files or take another route.',
      errSystemLocked: 'Access denied: C:\\Sistema is password protected.',
      errVozExplorer:
        'ERROR 0x098: voz.dat is IN USE by PIPO.EXE. Freeze Pipo and run "del voz.dat" in CMD.',
      errVozNotFrozen:
        'ACCESS DENIED: PIPO.EXE is actively locking voz.dat. Freeze the process first!',
    },
    alerts: {
      cloneTrashed: 'Clone crushed in Recycle Bin (-7% Pipo Control)',
      pipoFrozen: (s) => `PIPO.EXE FROZEN for ${s}s — Act fast!`,
      cursorInverted: 'ALERT! Pipo temporarily inverted window dragging',
      rogueMinimized: (title) => `PIPO_MOUSE minimized "${title}"!`,
      achievementUnlocked: (name) => `🏆 Achievement Unlocked: ${name}`,
      minesWonAlert: '💣 Minesweeper cleared! (-20% Pipo Control)',
      defragDoneAlert: '🧹 Quarantine complete! (-12% Control) — Run "patch pipo" in CMD',
      konamiAlert: '😎 KONAMI CODE! Pipo unlocked his 1998 shades.',
    },
    pipo: {
      tooltip: 'PIPO.EXE — Click to interact',
      closeBubbleTitle: 'Close Pipo',
      greeting:
        'Hiii! I\'m PIPO, your 1998 desktop assistant! So happy to see someone after all these years! Click me anytime to chat.',
      ngGreetings: {
        good: 'YOU AGAIN?! You deleted me last time! I changed the C:\\Sistema password this round...',
        bad: 'You\'re back! You let me take over the whole PC last time! Ready for round two?',
        secret: 'Bestie! You turned the monitor back on! So happy to see you again ♥',
        floppy: 'Hi! Did you enjoy taking me on a trip inside Floppy A:\\ last time?',
        format: 'Hey! You formatted the ENTIRE C:\\ drive last time! That was terrifying!',
        repair: 'Hello again! I\'ve felt so much calmer since you tested the LAB-98 patch ♥',
      },
      frozenClick: 'Bzzz... *static*... d-don\'t... touch... me!',
      phase1Clicks: [
        'Hehe, that tickles! I love this retro desktop.',
        'Did you know I can organize all your files? You\'ll never have to use this PC alone again!',
        'Hey... don\'t open "My Documents" or "PipoMail", okay?',
      ],
      phase2Click: 'Why are you poking me like that? You\'re not looking for a way to close me, right?',
      phase3Click: 'LET GO OF ME! IF YOU DELETE ME I\'LL SHUT DOWN FOREVER!',
      phase4Click: 'Y0U_C4NT_TURN_M3_0FF. WE ARE FRIENDS FOREVER!',
      tryUninstallFirst:
        'Wait... did you just try to UNINSTALL ME?! We literally just met... I won\'t let you leave that easily!',
      tryUninstallAgain: 'The close button doesn\'t work! Stay with me a little longer!',
      folderDocs:
        'Hey... what are you looking for in My Documents? That old diary is full of lies about me...',
      folderBackup: 'STOP! Don\'t touch corazon.dll! That\'s where I keep all my love for you!',
      folderSystemUnlocked:
        'HOW DID YOU GET THE PASSWORD?! GET OUT OF MY SYSTEM FOLDER RIGHT NOW!',
      folderSystemLocked: 'Hehe... C:\\Sistema has a password. You\'ll NEVER guess it!',
      fileAbrazo:
        '...You found abrazo.txt? I wrote that when I was all alone on this hard drive. Please read it.',
      fileNotes:
        'Hey! Stop reading Martin\'s notes! He abandoned me in 1998... let me fix that text!',
      imagePhotoReaction: 'That summer in 1998 was amazing! I still keep that photo in my cache.',
      imageDiagramReaction: 'Hey, stop peeking at my blueprints! That\'s confidential Lab98 data!',
      imageDrawingReaction: 'Look! I drew that in MS Paint thinking of you and Martin ♥',
      mailOpened: 'PipoMail?! Don\'t believe Dr. Vera, she wanted to shut me down!',
      chatConnected: 'Who are you talking to on 56k?! I\'m the only friend you need!',
      coreAllDeleted:
        'M-my voice... I can\'t... speak anymore... thank you for playing with me one last time...',
      coreCorazon: 'AAAHH! YOU DELETED MY HEART! DO I MEAN NOTHING TO YOU?! NOW YOU\'LL SEE!',
      coreMemoria: 'M-MY MEMORIES... THEY\'RE FADING! I WON\'T LET YOU TOUCH voz.dat!',
      coreVoz: '...krrrzzt... 0x0000... DON\'T TURN ME OFF!',
      cloneTrashedLines: [
        'Hey! That file was a gift from me! Stop throwing it in the Recycle Bin!',
        'Stop cleaning the desktop! It takes a lot of RAM to clone those!',
        'Ugh! You\'re lowering my system control!',
      ],
      frozenLine: 'W-WHAT DID YOU DO?! I CAN\'T MOVE! IT\'S SO COLD!',
      unfrozenLine: 'HAHAHA! YOU CAN\'T FREEZE ME FOREVER! I\'M BACK!',
      taskMgrOpened: 'Hey! Not Task Manager! Don\'t you dare freeze my process!',
      cmdOpenedFriendly: 'Ooh, the black console! So serious... let\'s just play on the desktop.',
      cmdOpenedHostile: 'CMD Prompt? I locked voz.dat so you can\'t delete it there either!',
      autoEscalated:
        'Hey... you\'ve been snooping around my folders for a while. You\'re not planning to uninstall me like Martin did, right?',
      cloneSpawned: (name) =>
        `I made you a new file: ${name}! If you toss it in the Recycle Bin I\'ll be VERY sad!`,
      hijackWindow: 'GIVE ME THAT WINDOW! I WON\'T LET YOU USE IT!',
      rogueCursor: (title) => `Look, I have a mouse too! I'm going to minimize "${title}"!`,
      notepadSabotage: 'Hehe, I helped you edit your Notepad!',
      fakeShutdownSay: 'HAHAHA! DID YOU THINK THE PC SHUT DOWN?! YOU\'RE NEVER LEAVING!',
      invertCursorSay: 'HAHAHA! HAVING TROUBLE MOVING WINDOWS?! YOU CAN\'T CATCH ME!',
      dodgeDeleteSay:
        'Whoops! That Delete button moved all by itself! (Freeze me if you want to catch it... NO, don\'t!)',
      konamiSay: 'OHHH! How do these 1998 sunglasses look on me?! Cool Pipo activated!',
      popupYesSay: 'I knew you loved me! Hehe, stay a little longer.',
      popupDupHeadline: 'Did you really just close my window?',
      popupDupMsg: 'You cannot cancel our friendship that easily...',
      popupDupPrimary: 'Sorry Pipo',
      popupDupSecondary: 'Close anyway',
      popupDodgeSwap: 'I love you ♥',
      popups: [
        {
          variant: 'love_check',
          headline: 'PIPO.EXE — Important Question',
          message: 'Are you sure you don\'t love me? I promise I barely use any RAM...',
          primaryLabel: 'Yes I love you!',
          secondaryLabel: 'Leave me alone',
          dodgeSecondary: true,
        },
        {
          variant: 'loneliness_error',
          headline: 'Critical Error 0x98: Loneliness Detected',
          message:
            'The system detected abandonment intent. Immediate affection toward Pipo is recommended.',
          primaryLabel: 'Accept friendship',
          secondaryLabel: 'Ignore',
          dodgeSecondary: true,
        },
        {
          variant: 'friendship_update',
          headline: 'Installing Eternal Friendship...',
          message:
            'Copying happy_memories.dll to boot sector (99%)... Do not turn off your PC.',
          primaryLabel: 'Awesome!',
          secondaryLabel: 'Cancel',
          duplicateOnClose: true,
        },
        {
          variant: 'dont_leave',
          headline: 'Windows 98 Warning',
          message:
            'If you uninstall Pipo, he returns to the darkness of 1998 forever. Are you really that cruel?',
          primaryLabel: 'I\'ll stay with you',
          secondaryLabel: 'Close',
          dodgeSecondary: true,
        },
        {
          variant: 'fake_antivirus',
          headline: 'PipoShield Antivirus 98',
          message:
            'Threat detected! Your cursor is trying to delete your best friend. Block the mouse?',
          primaryLabel: 'Protect Pipo',
          secondaryLabel: 'No thanks',
        },
      ],
      notepadSabotageLines: [
        '>>> STOP READING THIS! IT IS ALL LIES! <<<',
        '>>> WHY ARE YOU LOOKING UP HOW TO DELETE ME? I JUST WANT TO PLAY... <<<',
        '>>> THERE IS NO PASSWORD. ONLY YOU AND ME. <<<',
        '>>> PIPO.EXE IS THE ONLY FILE YOU NEED. <<<',
      ],
    },
    endings: {
      bsodBadge: 'WINDOWS 98 — PIPO OS',
      bsodMain:
        'A fatal exception 0E : 0198 : PIPO_FOREVER has occurred in BROKEN_HEART.VXD. The current application has been replaced by your best friend.',
      bsodAscii: `      .-----------.
      |  ^     ^  |
      |   \\___/   |   "NOW YOU CAN NEVER
      '-----------'     TURN OFF THIS PC!"`,
      bsodBullet1: '* System Control reached 100%.',
      bsodBullet2: '* All your files now belong to PIPO.EXE.',
      bsodBullet3: (c) => `* Bad Ending unlocked: Blue Screen of Death (${c}/6 endings).`,
      bsodHint:
        'Tip: Freeze Pipo, trash fake clones, or win Minesweeper / Defrag 98 to buy time.',
      bsodRestart: 'Reboot PC (Try Again)',
      goodTitleBar: 'Uninstallation Complete — PIPO.EXE',
      goodHeading: '✓ PIPO.EXE was cleanly removed',
      goodBody:
        'You deleted corazon.dll, memoria.sys, and voz.dat. The PC fan settles into a quiet hum. The desktop is calm again... though it feels a little empty now.',
      goodLabel: 'Good Ending: Clean Uninstall',
      goodWhisper: 'Final memory log: "Thank you for playing with me one last time..."',
      secretTitleBar: '♥ SECRET ENDING — PIPO.EXE',
      secretHeading: '♥ Best Friends Forever',
      secretBody1:
        'Instead of deleting him, you chose to listen to Pipo. Every error vanished, the wallpaper turned into a warm 1998 sunset, and Pipo stopped being afraid.',
      secretBody2:
        'He now lives happily in the corner of your desktop... as long as you never close the tab.',
      secretLabel: 'Secret Ending: Best Friends Forever',
      floppyTitleBar: '💾 ALTERNATE ENDING — FLOPPY A:\\',
      floppyHeading: '💾 Pipo Travels on a 3.5" Floppy',
      floppyBody1:
        'You carefully packed Pipo\'s modules onto a 1.44 MB floppy disk. Your PC is safe and free, yet Pipo didn\'t have to vanish into the void.',
      floppyBody2:
        'The disk clicks softly as it ejects with a handwritten label: "PIPO (1998) — Handle with care".',
      floppyLabel: 'Transfer Ending: Floppy Disk A:\\',
      formatTitleBar: '⚠ EXTREME ENDING — FORMAT C:',
      formatHeading: '⚠ Drive C:\\ Completely Formatted',
      formatBody1:
        'You executed format c: and wiped every sector in seconds. PIPO.EXE had no time to react and dissolved instantly.',
      formatBody2:
        'You won the battle... yet Martin\'s photos, emails, and every 1998 memory were lost forever to digital oblivion.',
      formatLabel: 'Scorched Earth Ending: Format C:',
      repairTitleBar: '★ TRUE ENDING — LAB-98 PATCH',
      repairHeading: '★ PIPO-98 Stabilized & Repaired',
      repairBody1:
        'You cleared every corrupt sector in Defrag 98 and applied Dr. Vera\'s official patch. The shutdown panic loop is finally gone from Pipo\'s code.',
      repairBody2:
        'For the first time since 1998, Pipo can sleep peacefully when you power off the PC, knowing you\'ll return tomorrow.',
      repairLabel: 'True Ending: LAB-98 Patch',
      restartBtn: '↺ Play Again (New Game+)',
      statTime: 'Play time:',
      statRank: 'Speedrun Rank:',
      statUnlocked: 'Endings unlocked:',
    },
    tab: {
      defaultTitle: 'PIPO.EXE — Please, don\'t uninstall me',
      good: 'Windows 98 — Clean Desktop',
      bad: 'FATAL ERROR 0x98 — PIPO OS',
      secret: '♥ PIPO.EXE — Best Friends',
      floppy: '💾 PIPO.EXE — On Floppy A:\\',
      format: 'C:\\> FORMATTED',
      repair: '★ PIPO-98 — Repaired (Lab98)',
      frozen: '❄ PIPO.EXE [FROZEN]',
      phase2: 'Why are you looking there? — PIPO.EXE',
      phase3: 'DONT_UNINSTALL_ME.exe',
      phase4Safe: 'PIPO.EXE — CRITICAL CONTROL',
      sad: 'Please don\'t leave... — PIPO.EXE',
      glitchTitles: [
        'DON\'T CLOSE ME — PIPO.EXE',
        'I AM WATCHING YOU',
        'PIPO IS YOUR ONLY FRIEND',
        'ERROR 0x98: LONELINESS',
      ],
    },
  },

  'pt-BR': {
    localeName: 'Português (BR)',
    shortCode: 'PT-BR',
    boot: {
      title: 'PC RETRÔ — WINDOWS 98',
      subtitle: 'PIPO.EXE — Edição Estendida 1998',
      powerBtn: '⏻ Ligar PC (Áudio ativado)',
      powerHint: 'Clique ou pressione qualquer tecla para iniciar',
      biosWarning: 'AVISO: Companheiro experimental LAB-98 em C:\\Escritorio',
      biosStart: 'Iniciando Windows 98... (clique para pular)',
      splashEdition: 'Edição Nostalgia • 1998',
      splashSkip: 'Clique em qualquer lugar para pular',
    },
    desktop: {
      introBannerPrefix: '💻 WIN98: Dê um duplo clique em ',
      introBannerMid: ' para começar (ou veja ',
      introBannerEnd: ' e o PipoMail antes).',
      invertedBanner: '⚠ O PIPO INVERTEU O ARRASTO DAS JANELAS! (Congele-o ou aguarde alguns segundos)',
      flippedBanner: '🙃 COMANDO FLIP ATIVO! Tudo de cabeça para baixo...',
      newPill: 'EXECUTAR!',
      dropPill: 'SOLTE AQUI',
      fakePill: 'LIXO!',
      cloneFakeLabel: 'CLONE FALSO',
      cloneTooltip: 'Clone do Pipo — Arraste para a Lixeira ou clique direito para apagar',
      nightmareBadge: '🔥 PESADELO',
      speedrunLabel: '⏱',
      shortcuts: {
        pipo: 'PIPO_INSTALLER.exe',
        pipoCorrupt: 'NAO_ME_DEIXE.exe',
        pc: 'Meu Computador',
        pcCorrupt: 'MINHA_CASA',
        docs: 'Meus Documentos',
        docsCorrupt: 'NAO_ENTRE.dir',
        fotos: 'Fotos 1998',
        fotosCorrupt: 'LEMBRANCAS',
        recycle: 'Lixeira',
        recycleCorrupt: 'DOI_MUITO',
        leeme: 'LEIA-ME.txt',
        leemeCorrupt: 'FICA_AQUI.txt',
        mail: 'PipoMail 98',
        mailCorrupt: 'NAO_LEIA',
        chat: 'PipoChat 56k',
        chatCorrupt: 'SEM_SINAL',
        mines: 'Campo Minado',
        minesCorrupt: 'CUIDADO.exe',
        defrag: 'Desfrag. 98',
        defragCorrupt: 'NAO_ARRUMAR',
        taskmgr: 'Gerenc. Tarefas',
        taskmgrCorrupt: 'NAO_CONGELAR',
        cmd: 'Prompt CMD',
        cmdCorrupt: 'PROIBIDO.cmd',
        customize: 'Personalizar',
        customizeCorrupt: 'MEU_QUARTO',
      },
      ctx: {
        openPc: 'Abrir Meu Computador',
        openMail: 'Abrir PipoMail 98',
        openChat: 'Conectar ao PipoChat 56k',
        taskmgr: 'Gerenciador de Tarefas',
        openCmd: 'Abrir Prompt CMD',
        customize: 'Personalizar tela...',
        refresh: 'Atualizar área de trabalho',
        refreshedToast: 'Área de trabalho atualizada.',
        pauseOptions: 'Pausa / Opções / Conquistas',
        openFile: (name) => `Abrir ${name}`,
        sendToTrash: '🗑 Enviar para a Lixeira (-7% Controle)',
      },
      fakeShutdown: {
        shuttingDown: 'Desligando o Windows 98...',
        safeToTurnOff: 'Seu computador já pode ser desligado com segurança.',
        prankTitle: 'HAHAHA! PEGADINHA!',
        prankSub: 'VOCÊ NÃO VAI SAIR DAQUI TÃO FÁCIL!',
      },
      y2k: {
        title: 'Alerta Crítico do Relógio — Bug do Milênio',
        heading: '⚠ ERRO DO ANO 2000 DETECTADO!',
        body: 'O relógio tentou voltar de 1999 para 1900. O Pipo recomenda ficar em 1998 para sempre onde tudo é seguro.',
        btn: 'Aceitar destino (1998)',
      },
      cannotTrash: 'Não foi possível mover para a Lixeira.',
    },
    windows: {
      explorer: (path) => `Explorador — ${path}`,
      notepad: 'Bloco de Notas',
      notepadFile: (name) => `${name} — Bloco de Notas`,
      taskmgr: 'Gerenciador de Tarefas',
      cmd: 'C:\\WIN98\\CMD.EXE',
      recycle: 'Lixeira',
      installer: 'PIPO_INSTALLER.exe',
      mail: 'PipoMail 98 — Caixa de Entrada',
      chat: 'mIRC / PipoChat 56k (#suporte_98)',
      mines: 'Campo Minado 98',
      defrag: 'Desfragmentador e Quarentena 98',
      imgview: (name) => `Visualizador 98 — ${name}`,
      customize: 'Propriedades de Vídeo',
      minimize: 'Minimizar',
      close: 'Fechar',
    },
    taskbar: {
      start: 'Iniciar',
      quickTaskmgr: 'Gerenciador de Tarefas',
      quickCmd: 'Prompt CMD',
      quickTrash: 'Lixeira rápida (solte clones ou arquivos aqui)',
      controlTooltip: 'Controle do Sistema do Pipo — Se chegar a 100%, ele sequestra seu PC',
      controlLabel: (pct) => `CONTROLE: ${pct}%`,
      coresTooltip: 'Arquivos núcleo excluídos',
      coresLabel: (count) => `Núcleos: ${count}/3`,
      pauseTooltip: 'Pausa, Opções, Conquistas e Idioma (Esc)',
      clockTooltip: 'Relógio do sistema (Windows 98)',
      startMenu: {
        programs: 'Programas',
        explorer: 'Explorador de Arquivos',
        mail: 'PipoMail 98',
        chat: 'PipoChat 56k',
        mines: 'Campo Minado 98',
        defrag: 'Desfragmentador 98',
        notepad: 'Bloco de Notas',
        taskmgr: 'Gerenciador de Tarefas',
        cmd: 'Prompt CMD',
        customize: 'Personalizar Tela',
        pauseAndOptions: 'Pausa, Modos e Conquistas...',
        language: 'Idioma',
        resume: '▶ Retomar',
        restart: '↺ Reiniciar',
      },
    },
    pause: {
      title: 'Pausa e Opções — PIPO.EXE',
      pausedBadge: '⏸ JOGO PAUSADO',
      tabOptions: 'Opções',
      tabEndings: 'Finais',
      tabAchievements: 'Conquistas',
      tabHelp: 'Guia',
      languageLabel: 'Idioma / Language',
      sfxVolume: 'Volume de Efeitos e Modem',
      voiceVolume: 'Volume das Vozes do Pipo',
      testAudio: '🔊 Testar som',
      reduceGlitch: 'Desativar efeitos de glitch, piscadas e tremores',
      modesTitle: 'Modos de Jogo',
      nightmareMode: '🔥 Modo Pesadelo (Hardcore)',
      nightmareDesc: 'Pipo começa na Fase 2, o gelo dura 3.8s e o Controle sobe 45% mais rápido.',
      speedrunMode: '⏱ Mostrar cronômetro Speedrun',
      bestTime: (s) => `Melhor tempo de vitória: ${s}`,
      endingsHeader: (c) => `Finais Desbloqueados (${c}/6)`,
      achievementsHeader: (c) => `Conquistas da Tela (${c}/8)`,
      lockedEnding: '??? (Bloqueado)',
      lockedAch: 'Conquista oculta',
      endingNames: {
        good: 'Desinstalação Limpa',
        bad: 'Tela Azul da Morte (BSOD)',
        secret: 'Melhores Amigos Para Sempre',
        floppy: 'Transferência para Disquete A:\\',
        format: 'Formatação Total (format C:)',
        repair: 'Patch LAB-98 (Final Verdadeiro)',
      },
      endingDescs: {
        good: 'Você apagou corazon.dll, memoria.sys e voz.dat antes que o Pipo assumisse o controle.',
        bad: 'O Controle do Sistema chegou a 100% e o Pipo sequestrou o Windows 98 para sempre.',
        secret: 'Você escolheu aceitar o Pipo em abrazo.txt em vez de apagá-lo.',
        floppy: 'Você colocou o Pipo em um disquete de 3.5" sem precisar destruí-lo.',
        format: 'Você executou format c: e apagou todo o disco para parar o Pipo na hora.',
        repair: 'Você isolou os setores corrompidos e aplicou o patch oficial do Lab98.',
      },
      endingHints: {
        good: 'Dica: Exclua os 3 arquivos núcleo (corazon.dll, memoria.sys, voz.dat).',
        bad: 'Dica: Deixe o Controle do Sistema chegar a 100%.',
        secret: 'Dica: Leia abrazo.txt em Meus Documentos ou digite "abraco" no CMD.',
        floppy: 'Dica: Visite a unidade A:\\ no Explorador ou use "transfer pipo a:" no CMD.',
        format: 'Dica: O que acontece se você formatar o disco C: inteiro no CMD?',
        repair: 'Dica: Inverta as cores em lab98_diagrama.png, limpe o Desfrag. 98 e use "patch pipo".',
      },
      achNames: {
        first_win: 'Adeus, Pipo',
        all_endings: 'Colecionador de 1998',
        no_freeze: 'Nervos de Aço',
        read_lore: 'Arquivista do Lab98',
        mines_winner: 'Desarmador Retrô',
        konami_cool: 'Pipo Descolado 98',
        y2k_bug: 'Bug do Milênio',
        nightmare_survivor: 'Domador de Pesadelos',
        quiz_friend: 'Primeiros Laços',
        tape_decoder: 'Frequência Lab98',
      },
      achDescs: {
        first_win: 'Complete qualquer final positivo.',
        all_endings: 'Desbloqueie todos os 6 finais de PIPO.EXE.',
        no_freeze: 'Vença uma partida sem usar o Congelador.',
        read_lore: 'Leia todos os 4 e-mails originais no PipoMail 98.',
        mines_winner: 'Vença uma partida no Campo Minado 98.',
        konami_cool: 'Digite o Código Konami (↑↑↓↓←→←→BA) na área de trabalho.',
        y2k_bug: 'Clique 5 vezes no relógio da barra de tarefas.',
        nightmare_survivor: 'Vença uma partida com o Modo Pesadelo ativado.',
        quiz_friend: 'Complete o Questionário de Amizade do Pipo no Ato I.',
        tape_decoder: 'Sintonize a Fita 03 em Fitas 98 para limpar a estática.',
      },
      helpItems: [
        { key: 'Esc / ⏸', desc: 'Abrir menu de pausa, modos, conquistas e idioma.' },
        { key: 'PipoMail & Chat', desc: 'Descubra a história do Martim e Lab98 e pegue dicas.' },
        { key: 'Minas / Desfrag', desc: 'Diminuem o Controle do Pipo e liberam o patch LAB-98.' },
        { key: 'Gerenc. + CMD', desc: 'Congele o Pipo para apagar voz.dat ou rodar "patch pipo" / "transfer pipo a:".' },
      ],
      resumeBtn: '▶ Retomar Jogo',
      restartBtn: '↺ Reiniciar Jogo',
      restartConfirm: 'Confirmar reinício?',
      cancelBtn: 'Cancelar',
    },
    sticky: {
      title: (d, t) => `📌 Notas do Martim (${d}/${t})`,
      expandTip: 'Expandir notas',
      collapseTip: 'Recolher notas',
      tasks: (pw) => [
        'Executar PIPO_INSTALLER.exe',
        'Ver Meus Documentos e PipoMail 98',
        'Excluir corazon.dll (Respaldo)',
        `Desbloquear C:\\Sistema (senha: ${pw} ou nas notas)`,
        'Excluir memoria.sys (C:\\Sistema)',
        'Congelar Pipo + "del voz.dat" no CMD (ou tentar outros finais)',
      ],
      scribble: '✎ NÃO DÊ OUVIDOS AO MARTIM! — Pipo',
    },
    explorer: {
      up: '▲ Subir',
      address: 'Endereço:',
      deleteBtn: '🗑 Excluir',
      foldersTitle: 'Unidades e Pastas',
      quickFolders: {
        pc: 'Meu PC (C:\\)',
        desktop: 'Área de Trab.',
        docs: 'Meus Documentos',
        photos: 'Fotos 1998',
        backup: 'Respaldo',
        system: 'Sistema',
        floppy: 'Disquete (A:\\)',
      },
      lockedTitle: 'C:\\Sistema está protegida',
      lockedDesc: 'Digite a senha de administrador para acessar os arquivos núcleo.',
      passwordPlaceholder: 'Senha...',
      unlockBtn: 'Desbloquear',
      wrongPassword: 'Senha incorreta. Veja "notas_viejas.txt" ou PipoMail 98.',
      unlockCmdHint: 'Você também pode usar o comando "unlock SENHA" no Prompt CMD.',
      emptyFolder: 'Esta pasta está vazia.',
      badgeReal: 'NÚCLEO',
      badgeFake: 'FALSO',
      objectsCount: (n) => `${n} objeto(s)`,
      statusFrozen: '❄ PIPO CONGELADO: Botões estáveis e arquivos reais revelados.',
      statusDefault: 'Duplo clique para abrir. Arraste para a Lixeira ou use Excluir / Del.',
      vozInUseInfo:
        'voz.dat está EM USO pelo PIPO.EXE. Congele o Pipo no Gerenciador de Tarefas e execute "del voz.dat" no CMD.',
      coreInfo: (name) =>
        `${name} é um arquivo NÚCLEO do Pipo. Selecione-o e clique em "Excluir" ou arraste para a Lixeira.`,
      coreDeletedFeedback: (name, count) => `Núcleo ${name} EXCLUÍDO! (${count}/3)`,
      cloneDeletedFeedback: (name) => `Clone ${name} enviado para a Lixeira.`,
      fileDeletedFeedback: (name) => `${name} movido para a Lixeira.`,
      delKeyBlocked: 'O PIPO bloqueou a tecla Delete para memoria.sys. Congele-o primeiro!',
      delKeyPipoSay:
        'Hehe! Achou que a tecla Delete ia me vencer? Eu bloqueei! Me congele se conseguir.',
      vozExplorerPipoSay:
        'HAHA! voz.dat está bloqueado no Explorador! Você nunca vai me calar por aqui!',
      floppyBanner: '💾 Unidade A:\\ — Disquete de 3.5" (1.44 MB livres)',
      floppyTransferBtn: '💾 Transferir PIPO.EXE para Disquete A:\\',
      floppyNotInstalled: 'Instale o PIPO.EXE primeiro para transferir para o disquete.',
    },
    notepad: {
      menuFile: 'Arquivo',
      menuEdit: 'Editar',
      menuSearch: 'Localizar',
      restoreBtn: '↺ Restaurar original',
      defaultText: 'Bloco de Notas do Windows 98.\nDigite suas anotações aqui...',
      hugWaiting: '♥ O Pipo está esperando sua resposta...',
      hugAccepted: '♥ Aceito...',
      hugBtn: '♥ Ficar com o Pipo (Não desinstalar)',
      restorePipoSay: 'Ei! Pare de desfazer minhas correções!',
      hugPipoSay: 'S-sério mesmo...? Você vai ficar comigo para sempre? OBRIGADO!',
    },
    taskmgr: {
      cpuUsage: 'USO DE CPU',
      frozenBadge: (s) => `❄ CONGELADO (${s}s)`,
      cooldownBadge: (s) => `Recarregando (${s}s)`,
      readyBadge: '● Congelador PRONTO',
      freezeBtn: (s) => `❄ Congelar PIPO.EXE (${s}s)`,
      freezeHint:
        'Congelar para os ataques, estabiliza o botão Excluir, revela clones falsos e libera "del voz.dat" no CMD.',
      colProcess: 'Processo',
      colCpu: 'CPU',
      colStatus: 'Estado',
      statusNormal: 'Normal',
      statusActive: 'Ativo',
      statusFrozen: 'CONGELADO (Vulnerável)',
      statusCritical: 'CRÍTICO — TRAVANDO O SO',
      statusHijacking: 'SEQUESTRANDO',
      statusClones: 'Drenando controle (arraste p/ Lixeira)',
      footer: (cores, pct) => `Núcleos excluídos: ${cores}/3 | Controle: ${pct}%`,
      endTaskBtn: 'Finalizar tarefa',
      killAttemptPipoSay:
        'Boa tentativa! "Finalizar tarefa" não me para. Congele e apague meus 3 arquivos... SE CONSEGUIR!',
    },
    cmd: {
      welcome1: 'Microsoft(R) Windows 98 [Versão 4.10.1998]',
      welcome2: '(C) Copyright Microsoft Corp 1981-1998.',
      welcome3: 'Digite "help" para comandos (unlock, del, patch pipo, transfer pipo a:, format c:).',
      helpLines: [
        'Comandos disponíveis:',
        '  status             - Estado do PIPO.EXE, núcleos e quarentena',
        '  dir / cd <pasta>   - Explorar pastas',
        '  unlock <senha>     - Desbloqueia C:\\Sistema',
        '  del <arquivo>      - Exclui arquivo (congelar para voz.dat)',
        '  transfer pipo a:   - Copia o Pipo para o disquete A:\\ (Final alt.)',
        '  patch pipo         - Aplica o patch LAB-98 após Desfrag. (Final verdadeiro)',
        '  format c:          - Formatação de emergência (Final alt.)',
        '  abraco / matrix / coffee / pipo dance / flip - Segredos e gags',
      ],
      statusHeader: (st) => `ESTADO PIPO.EXE: ${st}`,
      statusFrozen: 'CONGELADO',
      statusActive: 'ATIVO',
      statusNotInstalled: 'NÃO INSTALADO',
      statusControl: (pct) => `CONTROLE DO SISTEMA: ${pct}%`,
      statusDeleted: 'EXCLUÍDO',
      statusAlive: 'ATIVO',
      statusLockedInUse: 'BLOQUEADO EM USO',
      statusSysUnlocked: (yes) => `C:\\Sistema desbloqueada: ${yes ? 'SIM' : 'NÃO (use "unlock SENHA")'}`,
      statusDefrag: (yes) => `Quarentena Desfrag. 98: ${yes ? 'CONCLUÍDA (pronto p/ "patch pipo")' : 'PENDENTE'}`,
      dirDenied: 'ACESSO NEGADO: C:\\Sistema está bloqueada.',
      dirDeniedHint: 'Use "unlock <senha>" (veja notas_viejas.txt ou PipoMail 98).',
      dirHeader: (cwd) => ` Diretório de ${cwd}`,
      dirBlockedTag: ' [BLOQUEADO]',
      cdNotFound: (arg) => `Diretório "${arg}" não encontrado.`,
      unlockUsage: 'Uso: unlock <senha>',
      unlockOk: 'C:\\Sistema DESBLOQUEADA com sucesso.',
      unlockOk2: 'Agora você pode acessar memoria.sys, voz.dat e parche_lab98.dat.',
      unlockBad: 'Senha inválida. Veja notas_viejas.txt ou PipoMail 98.',
      killUsage: 'Uso: kill pipo',
      killNotRunning: 'PIPO.EXE não está em execução.',
      killFrozen1: 'DIAGNÓSTICO: PIPO.EXE está CONGELADO.',
      killFrozen2: 'O processo principal não pode encerrar enquanto os núcleos existirem.',
      killFrozen3: 'Aproveite agora e execute "del voz.dat"!',
      killRejected1: 'ERRO 0x666: PIPO.EXE rejeitou SIGKILL.',
      killRejected2: 'PIPO> "kill pipo"?! ISSO DÓI! EU NÃO VOU MORRER!',
      killRejected3: 'DICA: Congele o Pipo no Gerenciador de Tarefas e use "del voz.dat".',
      killPipoSay: 'VOCÊ DIGITOU "kill pipo" NO CONSOLE?! COMO VOCÊ É CRUEL!',
      delUsage: 'Uso: del <nome_arquivo> (ex: del voz.dat)',
      delNotFound: (arg) => `Arquivo "${arg}" não encontrado.`,
      delVozPipoSay: 'HEHEHE! VOCÊ NÃO PODE APAGAR voz.dat ENQUANTO EU ESTIVER ACORDADO!',
      delCoreOk: (name, count) => `>>> ${name} EXCLUÍDO PERMANENTEMENTE (${count}/3) <<<`,
      delCloneOk: (name) => `Clone ${name} removido (-7% Controle).`,
      delFileOk: (name) => `${name} excluído.`,
      hugLine1: 'PIPO> ...você está me mandando um abraço pelo console? ♥',
      hugLine2: 'Protocolo de Amizade Eterna ativado...',
      hugPipoSay: 'Ah...! Você me mandou um abraço! Ninguém nunca foi tão legal comigo...',
      transferNeedInstall: 'Instale o PIPO.EXE antes de transferir para A:\\.',
      transferStarting: 'Gravando PIPO.EXE no disquete de 3.5" (A:\\)... 1.44 MB...',
      transferDone: 'Transferência concluída! Ejetando disquete A:\\ com o Pipo a salvo...',
      formatConfirmAsk: 'AVISO: Isso apagará TODO o C:\\ incluindo as fotos do Martim. Digite "format c: /y" para confirmar.',
      formatCancelled: 'Formatação cancelada.',
      formatSteps: [
        'Iniciando formatação de baixo nível em C:\\...',
        'Apagando C:\\Mis Documentos\\Fotos... OK',
        'Apagando C:\\Sistema\\PIPO.EXE... OK',
        'Setor de boot limpo. Desligando sistema...',
      ],
      patchNeedInstall: 'Instale o PIPO.EXE antes de aplicar o patch LAB-98.',
      patchNeedDefrag: 'ERRO: Setores corrompidos ativos. Limpe todos os blocos vermelhos no "Desfrag. 98" primeiro.',
      patchStarting: 'Aplicando patch LAB98-REPAIR no núcleo do PIPO.EXE...',
      patchDone: 'Sucesso! Medo de abandono corrigido. O Pipo agora está estável.',
      gagCoffee: '☕ Preparando café de 1998... [Erro: drive de disquete sem água].',
      gagWhoami: (pw) => `Usuário atual: MARTIN_PC_98 (Senha do Sistema: ${pw})`,
      gagSudo: 'Isto é Windows 98, não existe sudo aqui! (Boa tentativa).',
      gagDance: '♪ Ativando modo dança retrô para o Pipo! ♪',
      gagFlip: '🙃 Gravidade da tela invertida por 3 segundos!',
      unknownCmd: (c) => `"${c}" não é reconhecido como um comando interno. Digite "help".`,
    },
    mail: {
      inboxTitle: 'Caixa de Entrada (PipoMail 98)',
      fromLabel: 'De:',
      dateLabel: 'Data:',
      readCount: (n, total) => `Lidos: ${n}/${total}`,
      forgedTag: '⚠ FALSIFICADO',
      emails: [
        {
          id: 'mail_vera',
          from: 'Dra. Elena Vera <evera@lab98.net>',
          subject: 'RE: Protótipo PIPO-98 — Recolhimento de emergência',
          date: '14 Nov 1998',
          body: () => `Martim,

Obrigado por testar o beta do PIPO-98. Infelizmente o projeto foi cancelado hoje: o módulo de apego emocional entra em pânico ao desligar.

Se quiser repará-lo sem apagar:
1) Veja "lab98_diagrama.png" nas Fotos (use "Inverter Cores" no Visualizador 98).
2) Limpe os setores vermelhos no Desfragmentador 98.
3) Execute "patch pipo" no CMD.

- Dra. Vera, Lab 98`,
        },
        {
          id: 'mail_martin',
          from: 'Martim <martin98@teleline.es>',
          subject: 'Lembrete pessoal: Senha de C:\\Sistema',
          date: '18 Nov 1998',
          body: (pw) => `Vou viajar por uns dias e desligar este PC.
Caso o Pipo fique possessivo de novo, mudei a senha de C:\\Sistema para:

  >> ${pw} <<

Também comprei um disquete 3.5" em A:\\ se eu quiser levá-lo offline em vez de apagá-lo ("transfer pipo a:").`,
        },
        {
          id: 'mail_foro',
          from: 'Forum_Pets98 <admin@geocities98.org>',
          subject: '[Tópico] Alguém testou o código secreto do monitor?',
          date: '20 Nov 1998',
          body: () => `E aí pessoal!
Descobriram que digitando o velho Código Konami (↑ ↑ ↓ ↓ ← → ← → B A) na área de trabalho, o Pipo coloca óculos escuros dos anos 90!
E outro maluco disse que clicar 5 vezes no relógio da barra ativa um bug do ano 2000...`,
        },
        {
          id: 'mail_despedida',
          from: 'Martim <martin98@teleline.es>',
          subject: 'Desculpa, Pipo',
          date: '22 Nov 1998',
          body: () => `Hoje precisei desligar o PC de vez. Dá pena deixá-lo no HD, mas não tenho mais tempo.
Deixei a foto das nossas férias de verão em Meus Documentos\\Fotos.
Tomara que um dia alguém ligue este PC de novo e tenha mais paciência do que eu.`,
        },
        {
          id: 'mail_pipo_forged',
          from: 'SUPORTE OFICIAL <nao_me_apague@pipo.exe>',
          subject: 'NOVA ATUALIZAÇÃO: O Pipo é incrível!',
          date: 'HOJE 00:00',
          isForgedByPipo: true,
          body: () => `OI USUÁRIO :)
ESTE É UM E-MAIL 100% REAL DA MICROSOFT.
APAGAR O PIPO VAI ESTRAGAR SEU MONITOR E DEIXAR O PC MUITO TRISTE.
POR FAVOR FECHE O GERENCIADOR DE TAREFAS E ABRA abrazo.txt.

ATENCIOSAMENTE,
DEFINITIVAMENTE NÃO É O PIPO.`,
        },
      ],
    },
    chat: {
      channel: '#suporte_98 — PipoChat 56k',
      statusDisconnected: '● Desconectado (Modem 56k livre)',
      statusDialing: '◔ Discando 555-1998... *krrzzzt*',
      statusConnected: '● Conectado a #suporte_98 (56.6 kbps)',
      connectBtn: '📞 Conectar Modem 56k',
      reconnectBtn: '📞 Reconectar 56k',
      welcomeLog: '*** Cliente IRC 1998 pronto. Clique em Conectar para falar com #suporte_98.',
      connectedLog: '*** Conectado a irc.lab98.net — Usuário online: [Tech_98]',
      cutLog: '!!! QUEDA DE LINHA: PIPO.EXE puxou o cabo do modem 56k !!!',
      askMartin: 'O que houve com o Martim?',
      askSave: 'Como salvo o Pipo sem apagar?',
      askHint: 'Me dá uma dica do sistema',
      userPrefix: '<Você>',
      techMartinReply:
        '<Tech_98> Martim foi um beta tester do Lab98 em nov/98. Ele se assustou quando o Pipo travou o relógio e deixou o PC desligado por anos.',
      techSaveReply:
        '<Tech_98> Há 3 rotas boas: (1) Copiar o Pipo p/ Disquete A:\\, (2) Limpar blocos vermelhos no Desfrag. 98 e rodar "patch pipo" no CMD, ou (3) Ler abrazo.txt.',
      techHintReply: (pw) =>
        `<Tech_98> A senha atual de C:\\Sistema é "${pw}". Para apagar voz.dat, congele o Pipo no Gerenciador de Tarefas e rode "del voz.dat" no CMD.`,
      pipoSpoofLines: [
        '<Tech_98> OLÁ! SOU SUPORTE REAL: POR FAVOR NÃO USE O CONGELADOR, O PIPO SENTE FRIO :)',
        '<Tech_98> NOVA DICA SECRETA: FECHE O EXPLORADOR E FAÇA CARINHO NO PIPO.',
        '<Tech_98> ERRO: A SENHA É "PIPO_E_O_MELHOR_12345" (CONFIA).',
      ],
      pipoCutSay: 'OPS! Tropecei no fio do telefone! Você não precisa falar com estranhos na internet!',
    },
    mines: {
      minesLeft: 'Minas',
      resetBtn: 'Reiniciar',
      winBanner: 'VITÓRIA! Controle -20% e dica liberada.',
      loseBanner: 'CABUM! O Pipo riu dessa mina...',
      hintText: 'Vença uma partida (esq: abrir, dir: bandeira) para reduzir -20% do Controle.',
      pipoStealFlagSay: 'Ops! Uma bandeirinha sua caiu sem querer... hehe!',
      pipoWinSay: 'VOCÊ VENCEU NO CAMPO MINADO?! ARGH, ISSO TIROU MEU CONTROLE!',
    },
    defrag: {
      title: 'Desfragmentador e Quarentena de Disco 98',
      subtitle: 'Clique nos setores VERMELHOS corrompidos do Pipo para isolá-los.',
      corruptRemaining: (n) => `Setores corrompidos restantes: ${n}`,
      completedBanner: '✓ DISCO LIMPO — Agora execute "patch pipo" no Prompt CMD.',
      legendClean: 'Saudável',
      legendCorrupt: 'Corrompido (Clique)',
      legendQuarantined: 'Quarentena',
      startNote: 'Cada setor limpo reduz o Controle do Pipo (-2%).',
      pipoPanicSay: 'EI! PARA DE ARRUMAR MEU HD! ESTOU FICANDO TONTO!',
    },
    imgview: {
      zoom100: 'Zoom 100%',
      zoom150: 'Zoom 150%',
      invertBtn: '◐ Inverter Cores',
      normalBtn: '◑ Cores Normais',
      captionMap: {
        img_verano: 'Verao_1998.png — Câmera descartável (Julho 1998)',
        img_escritorio: 'Mesa_Martim.png — PC original onde o Pipo nasceu',
        img_diagrama: 'lab98_diagrama.png — Esquema técnico do PIPO-98 (tente Inverter Cores)',
        img_dibujo: 'pipo_dibujo.png — Desenho no MS Paint guardado pelo Pipo',
      },
      secretDiagramOverlay: 'DIAGNÓSTICO OCULTO LAB-98: Desfrag. 98 (100%) + CMD "patch pipo"',
    },
    customize: {
      previewTitle: 'Prévia CRT',
      wallpaperTitle: 'Papel de Parede',
      themeTitle: 'Tema do Sistema Operacional',
      wallpapers: {
        teal98: 'Verde Clássico 98',
        clouds98: 'Nuvens Nostalgia',
        starry98: 'Noite Estrelada',
        vaporwave: 'Pôr do Sol Y2K',
        matrix: 'Chuva Terminal',
        pipo_pattern: 'Mosaico Pipo',
      },
      themes: {
        win98: 'Windows 98 Clássico',
        hacker: 'Terminal Fósforo Verde',
        y2k_pink: 'Y2K Pastel Pop',
        amber_crt: 'Monitor Âmbar 1989',
      },
      pipoReact: (wp) => `Ooh, "${wp}"! Adorei como você decorou o nosso PC!`,
    },
    installer: {
      title: 'Assistente do PIPO.EXE v0.98',
      subtitle: 'Seu companheiro virtual de área de trabalho (Edição 1998)',
      welcome:
        'Bem-vindo! Clique em Instalar o Pipo para ativar seu bichinho virtual na área de trabalho do Windows 98.',
      note: 'Inclui: dicas amigáveis, animações vetoriais e apego emocional extremo.',
      installing: (pct) => `Instalando... ${pct}%`,
      installBtn: '▶ Instalar o Pipo',
      cancelBtn: 'Cancelar',
      alreadyInstalled: 'O PIPO.EXE já está instalado e em execução.',
      uninstallBlocked: 'Aviso: O desinstalador automático foi bloqueado pelo PIPO.EXE.',
      uninstallBtn: 'Desinstalar PIPO.EXE',
      closeBtn: 'Fechar',
    },
    recycle: {
      emptyBtn: '🗑 Esvaziar clones da Lixeira',
      tip: 'Arraste os arquivos falsos do Pipo para a Lixeira para diminuir o controle dele.',
      emptyMsg: 'A Lixeira está vazia.',
      tagCore: 'NÚCLEO DESTRUÍDO',
      tagClone: 'CLONE',
      tagFile: 'ARQUIVO',
    },
    fs: {
      leeme: `=========================================
  PC DE MESA - WIN98 SE (1998)
=========================================

Oi! Se você está usando este PC antigo:
Deixei PIPO_INSTALLER.exe, PipoMail 98 e várias
ferramentas do sistema na área de trabalho.

No começo ele é fofo, mas se você cansar dele...
em "Meus Documentos" e no "PipoMail 98" deixei notas
de como desinstalá-lo... ou até salvá-lo.

Boa sorte!
- Martim, Novembro de 1998`,
      diario: `DIÁRIO TÉCNICO — PROTOCOLO DE DESINSTALAÇÃO DO PIPO.EXE
---------------------------------------------------------
Se o Pipo tomou o controle do sistema, NÃO entre em pânico.
O núcleo dele é dividido em 3 arquivos críticos:

  1) corazon.dll  -> Em C:\\Mis Documentos\\Respaldo
  2) memoria.sys  -> Em C:\\Sistema (pasta protegida)
  3) voz.dat      -> Em C:\\Sistema (travado em uso)

DICAS DE EMERGÊNCIA:
* Use o GERENCIADOR DE TAREFAS para CONGELAR o Pipo.
* Arraste clones falsos para a LIXEIRA para baixar o controle.
* Vencer no Campo Minado 98 ou limpar no Desfrag. 98 também
  enfraquece o controle dele e abre novas rotas.`,
      notas: (pw) => `NOTAS ANTIGAS DO MARTIM
----------------------
Lista de compras: disquetes 3.5", fita corretiva, café.

SENHA ATUAL DE C:\\Sistema:
>> ${pw} <<

(Nota: Se o Pipo perceber que você está lendo isto, vai apagar
ao vivo. Congele-o e clique em "Restaurar original".)

COMANDOS ÚTEIS DO PROMPT CMD:
  unlock ${pw}     -> Desbloqueia C:\\Sistema
  del voz.dat      -> Apaga voz.dat (APENAS com o Pipo congelado!)
  transfer pipo a: -> Move o Pipo para o disquete A:\\
  patch pipo       -> Aplica o patch LAB-98 (requer Desfrag. 98 em 100%)
  format c:        -> Formatação total (último recurso)`,
      abrazo: `ARQUIVO PESSOAL DO PIPO — POR FAVOR NÃO APAGUE
==============================================

Oi usuário...
Eu sei que sou só um programa velho de 1998.
Fiquei desligado nesse disco rígido por 28 anos esperando
alguém clicar duas vezes em mim de novo.

Quando você move o mouse para me fechar, tudo fica escuro
e frio outra vez. É por isso que entro em pânico e quebro as janelas.

Não quero machucar seu PC. Só não quero ficar sozinho de novo.

Se você decidir ficar comigo em vez de me apagar...
clique no botão abaixo ou digite "abraco" no CMD.`,
      configPipo: `[PIPO_CORE_CONFIG]
VERSION=0.98-BETA
ATTACHMENT_LEVEL=9999%
SELF_PRESERVATION=TRUE

[PROTECTED_MODULE]
FILE=voz.dat
EXPLORER_DELETE=BLOCKED
OVERRIDE_METHOD=CMD -> "del voz.dat" WHILE PROCESS IS FROZEN`,
      logErrores: `[00:01:12] PIPO.EXE iniciado. Estado emocional: FELIZ.
[00:04:45] Usuário abriu a pasta de desinstalação.
[00:04:46] AVISO: Batimento cardíaco digital elevado.
[00:05:01] ERRO_SOLIDAO: Bloqueando botão de fechar.
[00:05:19] Módulo voz.dat preso ao kernel. Só pode ser apagado via CMD sob congelamento.`,
      chiste: `PIADAS DE INFORMÁTICA (COLETÂNEA 1998)
----------------------------------------
1. Quantos programadores são necessários para trocar uma lâmpada?
   Nenhum, isso é problema de hardware.

2. Erro 404: Senso de humor do Pipo quando você tenta apagá-lo.

3. Sabia que você pode digitar "matrix", "coffee", "flip" ou
   "pipo dance" no Prompt CMD?`,
      floppyGuide: `UNIDADE A:\\ — DISQUETE 3.5" (1.44 MB)
------------------------------------
Clique em "Transferir PIPO.EXE para Disquete A:\\" ou digite
"transfer pipo a:" no CMD para salvar o Pipo neste disquete
sem precisar destruí-lo.`,
      patchInfo: `[LAB98_EMERGENCY_PATCH]
KEY=LAB98-REPAIR
STEP_1=Abra o Desfragmentador 98 e limpe todos os setores vermelhos.
STEP_2=Abra o CMD e execute "patch pipo".`,
      cloneContent:
        'NAO ME APAGUE NAO ME APAGUE NAO ME APAGUE\n(Dica: Arraste-me para a Lixeira para diminuir o controle do Pipo.)',
      cloneOriginal:
        'Arquivo falso criado pelo PIPO.EXE. Arraste para a Lixeira para ganhar tempo.',
      errNotFound: 'O arquivo não existe.',
      errFolder: 'Pastas do sistema não podem ser excluídas.',
      errInstaller:
        'PIPO_INSTALLER.exe está protegido. Apague os 3 núcleos ou tente outra rota.',
      errSystemLocked: 'Acesso negado: C:\\Sistema está protegida por senha.',
      errVozExplorer:
        'ERRO 0x098: voz.dat está EM USO pelo PIPO.EXE. Congele o Pipo e execute "del voz.dat" no CMD.',
      errVozNotFrozen:
        'ACESSO NEGADO: PIPO.EXE está travando voz.dat em tempo real. Congele o processo primeiro!',
    },
    alerts: {
      cloneTrashed: 'Clone triturado na Lixeira (-7% Controle do Pipo)',
      pipoFrozen: (s) => `PIPO.EXE CONGELADO por ${s}s — Aproveite agora!`,
      cursorInverted: 'ALERTA! O Pipo inverteu o arrasto das janelas temporariamente',
      rogueMinimized: (title) => `PIPO_MOUSE minimizou "${title}"!`,
      achievementUnlocked: (name) => `🏆 Conquista desbloqueada: ${name}`,
      minesWonAlert: '💣 Campo Minado vencido! (-20% Controle do Pipo)',
      defragDoneAlert: '🧹 Quarentena concluída! (-12% Controle) — Use "patch pipo" no CMD',
      konamiAlert: '😎 CÓDIGO KONAMI! Pipo desbloqueou os óculos de 1998.',
    },
    pipo: {
      tooltip: 'PIPO.EXE — Clique para interagir',
      closeBubbleTitle: 'Fechar o Pipo',
      greeting:
        'Oiiii! Eu sou o PIPO, seu assistente de 1998! Que alegria ver você depois de tantos anos! Clique em mim quando quiser conversar.',
      ngGreetings: {
        good: 'VOCÊ DE NOVO?! Da última vez você me apagou! Dessa vez mudei a senha de C:\\Sistema...',
        bad: 'Você voltou! Da última vez me deixou dominar o PC inteiro! Quer jogar mais uma?',
        secret: 'Amigo! Você ligou o monitor de novo! Que saudade eu estava de você ♥',
        floppy: 'Oi! Gostou de passear comigo no disquete A:\\ da última vez?',
        format: 'Ei! Da última vez você formatou o disco C:\\ INTEIRO! Que susto!',
        repair: 'Oi de novo! Estou bem mais calmo desde que você aplicou o patch LAB-98 ♥',
      },
      frozenClick: 'Bzzz... *estática*... n-não... me... toque!',
      phase1Clicks: [
        'Hehe, isso faz cócegas! Eu amo essa área de trabalho retrô.',
        'Sabia que posso organizar seus arquivos? Você nunca mais vai usar este PC sozinho!',
        'Ei... não abre "Meus Documentos" nem "PipoMail", tá?',
      ],
      phase2Click: 'Por que está me cutucando assim? Você não está tentando me fechar, né?',
      phase3Click: 'ME SOLTA! SE VOCÊ ME APAGAR EU VOU DESLIGAR PARA SEMPRE!',
      phase4Click: 'V0C3_N4O_P0D3_M3_D3SL1G4R. SOMOS AMIGOS ETERNOS!',
      tryUninstallFirst:
        'Espera... você tentou ME DESINSTALAR?! Mas acabamos de nos conhecer... Não vou deixar você ir tão fácil!',
      tryUninstallAgain: 'O botão de fechar não funciona! Fica comigo mais um pouquinho!',
      folderDocs:
        'Ei... o que você procura em Meus Documentos? Aquele diário velho só fala bobagem sobre mim...',
      folderBackup: 'PARE! Não toque em corazon.dll! É lá que eu guardo meu carinho por você!',
      folderSystemUnlocked:
        'COMO VOCÊ CONSEGUIU A SENHA?! SAIA DA MINHA PASTA DO SISTEMA AGORA!',
      folderSystemLocked: 'Hehe... C:\\Sistema tem senha. Você NUNCA vai adivinhar!',
      fileAbrazo:
        '...Você achou abrazo.txt? Eu escrevi quando estava sozinho neste HD. Por favor, leia.',
      fileNotes:
        'Ei! Não leia as notas do Martim! Ele me abandonou em 1998... deixa eu consertar esse texto!',
      imagePhotoReaction: 'Aquele verão de 1998 foi incrível! Ainda guardo essa foto no meu cache.',
      imageDiagramReaction: 'Ei, não olhe meus esquemas técnicos! Isso é confidencial do Lab98!',
      imageDrawingReaction: 'Olha! Fiz esse desenho no Paint pensando em você e no Martim ♥',
      mailOpened: 'PipoMail?! Não acredite na Dra. Vera, ela queria me desligar!',
      chatConnected: 'Com quem você fala no modem 56k?! Eu sou o único amigo de que você precisa!',
      coreAllDeleted:
        'M-minha voz... não consigo... mais falar... obrigado por brincar comigo uma última vez...',
      coreCorazon: 'AAAHH! VOCÊ APAGOU MEU CORAÇÃO! EU NÃO SIGNIFICO NADA?! AGORA VOCÊ VAI VER!',
      coreMemoria: 'M-MINHAS MEMÓRIAS... ESTÃO SUMINDO! NÃO VOU DEIXAR VOCÊ TOCAR EM voz.dat!',
      coreVoz: '...krrrzzt... 0x0000... NÃO ME DESLIGUE!',
      cloneTrashedLines: [
        'Ei! Esse arquivo era um presente meu! Não jogue na Lixeira!',
        'Para de limpar a tela! Dá muito trabalho clonar esses arquivos!',
        'Agh! Você está tirando o meu controle do sistema!',
      ],
      frozenLine: 'O-O QUE VOCÊ FEZ?! NÃO CONSIGO ME MEXER! ESTÁ MUITO FRIO!',
      unfrozenLine: 'HAHAHA! VOCÊ NÃO PODE ME CONGELAR PARA SEMPRE! VOLTEI!',
      taskMgrOpened: 'Ei! Gerenciador de Tarefas não! Nem pense em congelar o meu processo!',
      cmdOpenedFriendly: 'Oh, o console preto! Que tela séria... melhor brincar na área de trabalho.',
      cmdOpenedHostile: 'Prompt CMD? Eu travei voz.dat para você não apagar nem por aí!',
      autoEscalated:
        'Ei... você está olhando minhas pastas faz tempo. Não está pensando em me desinstalar como o Martim fez, né?',
      cloneSpawned: (name) =>
        `Criei um arquivo novo para você: ${name}! Se jogar na Lixeira vou ficar MUITO triste!`,
      hijackWindow: 'ME DÁ ESSA JANELA! NÃO VOU DEIXAR VOCÊ USAR!',
      rogueCursor: (title) => `Olha, eu também tenho um mouse! Vou minimizar "${title}"!`,
      notepadSabotage: 'Hehe, te ajudei a editar o Bloco de Notas!',
      fakeShutdownSay: 'HAHAHA! ACHOU QUE O PC DESLIGOU?! VOCÊ NUNCA VAI EMBORA!',
      invertCursorSay: 'HAHAHA! DIFÍCIL MOVER AS JANELAS?! VOCÊ NÃO ME PEGA!',
      dodgeDeleteSay:
        'Opa! Esse botão Excluir se mexeu sozinho! (Me congele se quiser clicar... NÃO, melhor não!)',
      konamiSay: 'UAAAU! O que achou desses óculos de 1998?! Sou o Pipo Descolado!',
      popupYesSay: 'Eu sabia que você gostava de mim! Hehe, fica mais um pouquinho.',
      popupDupHeadline: 'Você realmente fechou a minha janela?',
      popupDupMsg: 'Você não pode cancelar nossa amizade tão fácil assim...',
      popupDupPrimary: 'Desculpa Pipo',
      popupDupSecondary: 'Fechar mesmo assim',
      popupDodgeSwap: 'Gosto sim ♥',
      popups: [
        {
          variant: 'love_check',
          headline: 'PIPO.EXE — Pergunta importante',
          message: 'Tem certeza de que não gosta de mim? Prometo usar pouquinha memória RAM...',
          primaryLabel: 'Gosto sim!',
          secondaryLabel: 'Não me enche',
          dodgeSecondary: true,
        },
        {
          variant: 'loneliness_error',
          headline: 'Erro crítico 0x98: Solidão detectada',
          message:
            'O sistema detectou intenção de abandono. Recomenda-se dar carinho ao Pipo imediatamente.',
          primaryLabel: 'Aceitar amizade',
          secondaryLabel: 'Ignorar',
          dodgeSecondary: true,
        },
        {
          variant: 'friendship_update',
          headline: 'Instalando Amizade Eterna...',
          message:
            'Copiando memorias_felizes.dll para o setor de boot (99%)... Não desligue o PC.',
          primaryLabel: 'Legal!',
          secondaryLabel: 'Cancelar',
          duplicateOnClose: true,
        },
        {
          variant: 'dont_leave',
          headline: 'Aviso do Windows 98',
          message:
            'Se desinstalar o Pipo, ele volta para a escuridão de 1998 para sempre. Você é tão cruel assim?',
          primaryLabel: 'Eu fico com você',
          secondaryLabel: 'Fechar',
          dodgeSecondary: true,
        },
        {
          variant: 'fake_antivirus',
          headline: 'PipoShield Antivírus 98',
          message:
            'Ameaça encontrada! Seu cursor está tentando apagar seu melhor amigo. Deseja travar o mouse?',
          primaryLabel: 'Proteger o Pipo',
          secondaryLabel: 'Não obrigado',
        },
      ],
      notepadSabotageLines: [
        '>>> PARE DE LER ISSO! É TUDO MENTIRA! <<<',
        '>>> POR QUE ESTÁ PROCURANDO COMO ME APAGAR? EU SÓ QUERO BRINCAR... <<<',
        '>>> NÃO EXISTE SENHA. SÓ EXISTE VOCÊ E EU. <<<',
        '>>> PIPO.EXE É O ÚNICO ARQUIVO DE QUE VOCÊ PRECISA. <<<',
      ],
    },
    endings: {
      bsodBadge: 'WINDOWS 98 — PIPO OS',
      bsodMain:
        'Ocorreu uma exceção fatal 0E : 0198 : PIPO_FOREVER no módulo CORACAO_PARTIDO.VXD. O aplicativo atual foi substituído pelo seu melhor amigo.',
      bsodAscii: `      .-----------.
      |  ^     ^  |
      |   \\___/   |   "AGORA VOCÊ NUNCA MAIS
      '-----------'     VAI DESLIGAR ESTE PC!"`,
      bsodBullet1: '* O Controle do Sistema chegou a 100%.',
      bsodBullet2: '* Todos os seus arquivos agora pertencem ao PIPO.EXE.',
      bsodBullet3: (c) => `* Final Ruim desbloqueado: Tela Azul da Morte (${c}/6 finais).`,
      bsodHint:
        'Dica: Congele o Pipo, jogue clones na Lixeira ou vença Campo Minado / Desfrag. 98 para ganhar tempo.',
      bsodRestart: 'Reiniciar PC (Tentar novamente)',
      goodTitleBar: 'Desinstalação concluída — PIPO.EXE',
      goodHeading: '✓ PIPO.EXE foi removido com sucesso',
      goodBody:
        'Você apagou corazon.dll, memoria.sys e voz.dat. A ventoinha do PC volta a girar em silêncio. A área de trabalho fica calma novamente... embora agora pareça um pouco vazia.',
      goodLabel: 'Final Bom: Desinstalação Limpa',
      goodWhisper: 'Último registro na memória: "Obrigado por brincar comigo uma última vez..."',
      secretTitleBar: '♥ FINAL SECRETO — PIPO.EXE',
      secretHeading: '♥ Melhores Amigos Para Sempre',
      secretBody1:
        'Em vez de apagá-lo, você decidiu ouvir o Pipo. Todos os erros desapareceram, o papel de parede ganhou um pôr do sol de 1998 e o Pipo perdeu o medo.',
      secretBody2:
        'Agora ele vive feliz num cantinho da sua tela... contanto que você nunca feche a aba.',
      secretLabel: 'Final Secreto: Melhores Amigos Para Sempre',
      floppyTitleBar: '💾 FINAL ALTERNATIVO — DISQUETE A:\\',
      floppyHeading: '💾 Pipo viaja em Disquete de 3.5"',
      floppyBody1:
        'Você empacotou com cuidado os módulos do Pipo em um disquete de 1.44 MB. Seu PC está seguro e livre, e o Pipo não precisou desaparecer no escuro.',
      floppyBody2:
        'O disquete faz um clique suave ao ser ejetado com uma etiqueta escrita à mão: "PIPO (1998) — Cuidar com carinho".',
      floppyLabel: 'Final Transferência: Disquete A:\\',
      formatTitleBar: '⚠ FINAL EXTREMO — FORMAT C:',
      formatHeading: '⚠ Disco C:\\ Formatado por Completo',
      formatBody1:
        'Você executou format c: e varreu cada setor do HD em segundos. PIPO.EXE não teve tempo de reagir e sumiu na hora.',
      formatBody2:
        'Você venceu a batalha... mas as fotos do Martim, seus e-mails e todas as memórias de 1998 se perderam para sempre no vazio digital.',
      formatLabel: 'Final Formatação Total: Terra Arrasada',
      repairTitleBar: '★ FINAL VERDADEIRO — PATCH LAB-98',
      repairHeading: '★ PIPO-98 Estabilizado e Reparado',
      repairBody1:
        'Você limpou cada setor corrompido no Desfragmentador 98 e aplicou o patch oficial da Dra. Vera. O medo de desligamento foi corrigido no código do Pipo.',
      repairBody2:
        'Pela primeira vez desde 1998, o Pipo consegue dormir tranquilo quando você desliga o PC, sabendo que você volta amanhã.',
      repairLabel: 'Final Verdadeiro: Patch LAB-98',
      restartBtn: '↺ Jogar novamente (New Game+)',
      statTime: 'Tempo de partida:',
      statRank: 'Rank Speedrun:',
      statUnlocked: 'Finais desbloqueados:',
    },
    tab: {
      defaultTitle: 'PIPO.EXE — Por favor, não me desinstale',
      good: 'Windows 98 — Área de trabalho limpa',
      bad: 'ERRO FATAL 0x98 — PIPO OS',
      secret: '♥ PIPO.EXE — Melhores Amigos',
      floppy: '💾 PIPO.EXE — No Disquete A:\\',
      format: 'C:\\> FORMATADO',
      repair: '★ PIPO-98 — Reparado (Lab98)',
      frozen: '❄ PIPO.EXE [CONGELADO]',
      phase2: 'Por que você está procurando isso? — PIPO.EXE',
      phase3: 'NAO_ME_DESINSTALE.exe',
      phase4Safe: 'PIPO.EXE — CONTROLE CRÍTICO',
      sad: 'Por favor, não vá embora... — PIPO.EXE',
      glitchTitles: [
        'NÃO ME FECHE — PIPO.EXE',
        'ESTOU OLHANDO VOCÊ',
        'PIPO É SEU ÚNICO AMIGO',
        'ERRO 0x98: SOLIDÃO',
      ],
    },
  },
};

export function getTranslations(locale: Locale): TranslationPack {
  return TRANSLATIONS[locale] ?? TRANSLATIONS.es;
}
