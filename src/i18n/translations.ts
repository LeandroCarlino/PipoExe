import { EndingId, Locale, PopupPayload } from '../os/types';

export interface TranslationPack {
  localeName: string;
  shortCode: string;
  passwordDisplay: string;
  // Boot Screen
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
  // Desktop & shortcuts
  desktop: {
    introBannerPrefix: string;
    introBannerMid: string;
    introBannerEnd: string;
    invertedBanner: string;
    newPill: string;
    dropPill: string;
    fakePill: string;
    cloneFakeLabel: string;
    cloneTooltip: string;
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
    };
    ctx: {
      openPc: string;
      taskmgr: string;
      openCmd: string;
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
    cannotTrash: string;
  };
  // Window titles
  windows: {
    explorer: (path: string) => string;
    notepad: string;
    notepadFile: (name: string) => string;
    taskmgr: string;
    cmd: string;
    recycle: string;
    installer: string;
    minimize: string;
    close: string;
  };
  // Taskbar & Start Menu & Pause Menu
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
    startMenu: {
      programs: string;
      explorer: string;
      notepad: string;
      taskmgr: string;
      cmd: string;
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
    tabHelp: string;
    languageLabel: string;
    sfxVolume: string;
    voiceVolume: string;
    testAudio: string;
    reduceGlitch: string;
    endingsHeader: (count: number) => string;
    lockedEnding: string;
    endingNames: Record<EndingId, string>;
    endingDescs: Record<EndingId, string>;
    endingHints: Record<EndingId, string>;
    helpItems: { key: string; desc: string }[];
    resumeBtn: string;
    restartBtn: string;
    restartConfirm: string;
    cancelBtn: string;
  };
  // Sticky note
  sticky: {
    title: (done: number, total: number) => string;
    expandTip: string;
    collapseTip: string;
    tasks: string[];
    scribble: string;
  };
  // Explorer
  explorer: {
    up: string;
    address: string;
    deleteBtn: string;
    foldersTitle: string;
    quickFolders: {
      pc: string;
      desktop: string;
      docs: string;
      backup: string;
      system: string;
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
  };
  // Notepad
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
  // Task Manager
  taskmgr: {
    cpuUsage: string;
    frozenBadge: (secs: string) => string;
    cooldownBadge: (secs: string) => string;
    readyBadge: string;
    freezeBtn: string;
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
  // CMD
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
    unknownCmd: (cmd: string) => string;
  };
  // Installer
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
  // Recycle bin
  recycle: {
    emptyBtn: string;
    tip: string;
    emptyMsg: string;
    tagCore: string;
    tagClone: string;
    tagFile: string;
  };
  // FileSystem texts & errors
  fs: {
    leeme: string;
    diario: string;
    notas: string;
    abrazo: string;
    configPipo: string;
    logErrores: string;
    vacaciones: string;
    cloneContent: string;
    cloneOriginal: string;
    errNotFound: string;
    errFolder: string;
    errInstaller: string;
    errSystemLocked: string;
    errVozExplorer: string;
    errVozNotFrozen: string;
  };
  // Alerts & GameState
  alerts: {
    cloneTrashed: string;
    pipoFrozen: string;
    cursorInverted: string;
    rogueMinimized: (title: string) => string;
  };
  // Pipo AI dialogues & Popups
  pipo: {
    tooltip: string;
    closeBubbleTitle: string;
    greeting: string;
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
    popupYesSay: string;
    popupDupHeadline: string;
    popupDupMsg: string;
    popupDupPrimary: string;
    popupDupSecondary: string;
    popupDodgeSwap: string;
    popups: PopupPayload[];
    notepadSabotageLines: string[];
  };
  // Endings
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
    goodRestart: string;
    secretTitleBar: string;
    secretHeading: string;
    secretBody1: string;
    secretBody2: string;
    secretLabel: string;
    secretRestart: string;
    statTime: string;
    statUnlocked: string;
  };
  // Browser Tab Titles
  tab: {
    defaultTitle: string;
    good: string;
    bad: string;
    secret: string;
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
    passwordDisplay: 'AMIGO98',
    boot: {
      title: 'PC RETRO — WINDOWS 98',
      subtitle: 'PIPO.EXE — Por favor, no me desinstales',
      powerBtn: '⏻ Encender PC (Audio activado)',
      powerHint: 'Haz clic o presiona cualquier tecla para arrancar',
      biosWarning: 'ADVERTENCIA: Compañero virtual sin desinstalar en C:\\Escritorio',
      biosStart: 'Iniciando Windows 98... (clic para saltar)',
      splashEdition: 'Edición Nostalgia • 1998',
      splashSkip: 'Clic en cualquier lugar para saltar',
    },
    desktop: {
      introBannerPrefix: '💻 WIN98: Haz doble clic en ',
      introBannerMid: ' para iniciar (o explora ',
      introBannerEnd: ' primero).',
      invertedBanner: '⚠ ¡PIPO INVIRTIÓ EL ARRASTRE DE VENTANAS! (Congélalo o espera unos segundos)',
      newPill: '¡EJECUTAR!',
      dropPill: 'SOLTAR AQUÍ',
      fakePill: '¡BASURA!',
      cloneFakeLabel: 'CLON FALSO',
      cloneTooltip: 'Clon de Pipo — Arrástralo a la Papelera o clic derecho para eliminar',
      shortcuts: {
        pipo: 'PIPO_INSTALLER.exe',
        pipoCorrupt: 'NO_ME_DEJES.exe',
        pc: 'Mi PC',
        pcCorrupt: 'MI_HOGAR',
        docs: 'Mis Documentos',
        docsCorrupt: 'NO_ENTRES.dir',
        recycle: 'Papelera',
        recycleCorrupt: 'DUELE_MUCHO',
        leeme: 'LEEME.txt',
        leemeCorrupt: 'QUEDATE.txt',
        taskmgr: 'Admin. Tareas',
        taskmgrCorrupt: 'NO_CONGELAR',
        cmd: 'Consola CMD',
        cmdCorrupt: 'PROHIBIDO.cmd',
      },
      ctx: {
        openPc: 'Abrir Mi PC',
        taskmgr: 'Administrador de Tareas',
        openCmd: 'Abrir Consola CMD',
        refresh: 'Actualizar escritorio',
        refreshedToast: 'Escritorio actualizado.',
        pauseOptions: 'Pausa / Opciones / Idioma',
        openFile: (name) => `Abrir ${name}`,
        sendToTrash: '🗑 Enviar a la Papelera (-7% Control)',
      },
      fakeShutdown: {
        shuttingDown: 'Apagando Windows 98...',
        safeToTurnOff: 'Ahora puede apagar el equipo con seguridad.',
        prankTitle: '¡JAJAJA! ¡BROMA!',
        prankSub: '¡NO TE IRÁS DE AQUÍ TAN FÁCIL!',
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
      pauseTooltip: 'Pausa, Opciones e Idioma (Esc)',
      startMenu: {
        programs: 'Programas',
        explorer: 'Explorador de Archivos',
        notepad: 'Bloc de Notas',
        taskmgr: 'Administrador de Tareas',
        cmd: 'Consola CMD',
        pauseAndOptions: 'Pausa, Opciones y Finales...',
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
      tabHelp: 'Controles',
      languageLabel: 'Idioma / Language',
      sfxVolume: 'Volumen SFX y Ambiente',
      voiceVolume: 'Volumen Voces de Pipo',
      testAudio: '🔊 Probar sonido',
      reduceGlitch: 'Desactivar efectos de glitch, parpadeo y sacudidas (Accesibilidad)',
      endingsHeader: (c) => `Finales Desbloqueados (${c}/3)`,
      lockedEnding: '??? (Bloqueado)',
      endingNames: {
        good: 'Desinstalación Limpia',
        bad: 'Pantallazo Azul (BSOD)',
        secret: 'Mejores Amigos Para Siempre',
      },
      endingDescs: {
        good: 'Eliminaste corazon.dll, memoria.sys y voz.dat antes de que Pipo tomara el control.',
        bad: 'El Control del Sistema llegó al 100% y Pipo secuestró Windows 98 para siempre.',
        secret: 'Decidiste aceptar a Pipo en lugar de borrarlo. Ahora vive feliz en tu escritorio.',
      },
      endingHints: {
        good: 'Pista: Borra los 3 archivos núcleo de Pipo.',
        bad: 'Pista: Deja que el Control del Sistema alcance el 100%.',
        secret: 'Pista: Lee con atención los archivos en Mis Documentos...',
      },
      helpItems: [
        { key: 'Esc', desc: 'Abrir o cerrar el menú de pausa y opciones.' },
        { key: 'Admin. Tareas', desc: 'Congela a PIPO.EXE por 6.5 s para detener ataques y revelar clones.' },
        { key: 'Arrastrar → Papelera', desc: 'Tritura clones falsos para reducir -7% el Control de Pipo.' },
        { key: 'Consola CMD', desc: 'Usa "unlock AMIGO98" y "del voz.dat" mientras Pipo está congelado.' },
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
      tasks: [
        'Ejecutar PIPO_INSTALLER.exe',
        'Buscar pistas en Mis Documentos',
        'Eliminar corazon.dll (Respaldo)',
        'Desbloquear C:\\Sistema (clave en notas)',
        'Eliminar memoria.sys (C:\\Sistema)',
        'Congelar a Pipo + "del voz.dat" en CMD',
      ],
      scribble: '✎ ¡NO LE HAGAS CASO A MARTÍN! — Pipo',
    },
    explorer: {
      up: '▲ Subir',
      address: 'Dirección:',
      deleteBtn: '🗑 Eliminar',
      foldersTitle: 'Carpetas',
      quickFolders: {
        pc: 'Mi PC (C:\\)',
        desktop: 'Escritorio',
        docs: 'Mis Documentos',
        backup: 'Respaldo',
        system: 'Sistema',
      },
      lockedTitle: 'C:\\Sistema está protegida',
      lockedDesc: 'Introduce la contraseña de administrador para acceder a los archivos núcleo.',
      passwordPlaceholder: 'Contraseña...',
      unlockBtn: 'Desbloquear',
      wrongPassword: 'Contraseña incorrecta. Pista: revisa "notas_viejas.txt" en Mis Documentos.',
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
      freezeBtn: '❄ Congelar PIPO.EXE (6.5s)',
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
      welcome3: 'Escribe "help" para ver comandos disponibles (unlock, del, kill pipo, status).',
      helpLines: [
        'Comandos disponibles:',
        '  status             - Muestra estado de PIPO.EXE y sus 3 núcleos',
        '  dir                - Lista archivos de la carpeta actual',
        '  cd <carpeta>       - Cambia de directorio (ej: cd Mis Documentos)',
        '  unlock <clave>     - Desbloquea la carpeta C:\\Sistema',
        '  del <archivo>      - Elimina un archivo (requiere congelar para voz.dat)',
        '  kill pipo          - Intento de terminación de proceso / diagnóstico',
        '  abrazo             - Enviar señal amistosa a PIPO.EXE',
        '  cls                - Limpiar pantalla',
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
      dirDenied: 'ACCESO DENEGADO: C:\\Sistema está bloqueada.',
      dirDeniedHint: 'Usa "unlock <contraseña>" (revisa notas_viejas.txt en Mis Documentos).',
      dirHeader: (cwd) => ` Directorio de ${cwd}`,
      dirBlockedTag: ' [BLOQUEADO]',
      cdNotFound: (arg) => `No se encuentra el directorio "${arg}".`,
      unlockUsage: 'Uso: unlock <contraseña>',
      unlockOk: 'C:\\Sistema DESBLOQUEADA correctamente.',
      unlockOk2: 'Ya puedes ver memoria.sys y voz.dat en el Explorador o aquí en CMD.',
      unlockBad: 'Contraseña inválida. Revisa C:\\Mis Documentos\\notas_viejas.txt.',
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
      unknownCmd: (c) => `"${c}" no se reconoce como un comando interno. Escribe "help".`,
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
En el escritorio dejé el instalador de PIPO_INSTALLER.exe.
Era una mascota virtual experimental que descargué de un foro.

Al principio es muy simpático, pero si te cansa...
en "Mis Documentos" guardé mis notas técnicas sobre cómo
desinstalarlo por completo (el botón normal no funciona).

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
* Usa el ADMINISTRADOR DE TAREAS para CONGELAR a Pipo por 6.5 segundos.
  Mientras esté congelado, no podrá esquivar clics ni sabotearte,
  y sus clones falsos se delatarán.
* Si Pipo crea archivos clonados/basura, ARRÁSTRALOS A LA PAPELERA
  para bajar su nivel de Control del Sistema.
* La contraseña de C:\\Sistema está apuntada en "notas_viejas.txt".`,
      notas: `NOTAS VIEJAS DE MARTÍN
----------------------
Lista de compras: disquetes 3.5", cinta correctora, café.

CONTRASEÑA DE C:\\Sistema:
>> AMIGO98 <<

(Nota: Si Pipo descubre que estás leyendo esto, intentará
borrar la contraseña en vivo. Congélalo en el Administrador
de Tareas y presiona "Restaurar original" si la arruina.)

COMANDOS ÚTILES DE CONSOLA CMD:
  unlock AMIGO98   -> Desbloquea C:\\Sistema
  del voz.dat      -> Elimina voz.dat (¡SOLO si Pipo está congelado!)
  kill pipo        -> Intento de cierre forzado / diagnóstico`,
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
OVERRIDE_METHOD=CMD -> "del voz.dat" WHILE PROCESS IS FROZEN
NOTE=El Administrador de Tareas puede congelar a PIPO.EXE durante 6.5s.`,
      logErrores: `[00:01:12] PIPO.EXE iniciado. Estado emocional: FELIZ.
[00:04:45] Usuario abrió carpeta de desinstalación.
[00:04:46] ADVERTENCIA: Ritmo cardíaco digital elevado.
[00:05:01] ERROR_SOLEDAD: Bloqueando botón de cierre.
[00:05:19] Módulo voz.dat anclado al kernel. Solo eliminable por CMD bajo congelación.`,
      vacaciones: `    \\  |  /
  --- ( ) ---   Verano 1998
    /  |  \\
  ~~~~~~~~~~~~~
 ~   /\\   /\\   ~   La playa antes de instalar a Pipo.
~~~~~~~~~~~~~~~~~`,
      cloneContent:
        'NO ME BORRES NO ME BORRES NO ME BORRES\n(Pista: Arrástrame a la Papelera para quitarle control a Pipo.)',
      cloneOriginal:
        'Archivo falso creado por PIPO.EXE. Arrástralo a la Papelera para ganar tiempo.',
      errNotFound: 'El archivo no existe.',
      errFolder: 'No se pueden eliminar carpetas del sistema.',
      errInstaller:
        'PIPO_INSTALLER.exe está protegido. Debes eliminar sus 3 archivos núcleo (corazon.dll, memoria.sys, voz.dat).',
      errSystemLocked: 'Acceso denegado: C:\\Sistema está bloqueada por contraseña.',
      errVozExplorer:
        'ERROR 0x098: voz.dat está EN USO por PIPO.EXE. Congela a Pipo en el Administrador de Tareas y ejecuta "del voz.dat" en la Consola CMD.',
      errVozNotFrozen:
        'ACCESO DENEGADO: PIPO.EXE está bloqueando voz.dat en tiempo real. ¡Congela el proceso en el Administrador de Tareas primero!',
    },
    alerts: {
      cloneTrashed: 'Clon triturado en Papelera (-7% Control de Pipo)',
      pipoFrozen: 'PIPO.EXE CONGELADO durante 6.5s — ¡Aprovecha ahora!',
      cursorInverted: '¡ALERTA! Pipo invirtió el arrastre de ventanas temporalmente',
      rogueMinimized: (title) => `¡PIPO_MOUSE minimizó "${title}"!`,
    },
    pipo: {
      tooltip: 'PIPO.EXE — Haz clic para interactuar',
      closeBubbleTitle: 'Cerrar a Pipo',
      greeting:
        '¡Holaaa! Soy PIPO, tu asistente de 1998. ¡Qué alegría verte después de tantos años! Haz clic en mí cuando quieras charlar.',
      frozenClick: 'Bzzz... *estático*... ¡no... me... toques!',
      phase1Clicks: [
        '¡Jeje, eso da cosquillas! Me encanta este escritorio retro.',
        '¿Sabías que puedo organizar tus archivos? ¡Nunca más necesitarás usar esta PC solo!',
        'Oye... no vayas a abrir "Mis Documentos", ¿sí? Ahí solo hay papeles aburridos de Martín.',
      ],
      phase2Click: '¿Por qué me pinchas así? No estarás buscando cómo cerrarme, ¿verdad?',
      phase3Click: '¡SUÉLTAME! ¡SI ME BORRAS ME APAGARÉ PARA SIEMPRE!',
      phase4Click: 'N0_PU3D3S_APAGARM3. ¡SOMOS AMIGOS ETERNOS!',
      tryUninstallFirst:
        '¿Espera... intentaste DESINSTALARME? Pero si acabamos de conocernos... ¡No te dejaré ir tan fácil!',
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
      bsodBullet3: (c) => `* Final Malo desbloqueado: Pantallazo Azul (${c}/3 finales).`,
      bsodHint:
        'Consejo: Congela a Pipo en el Administrador de Tareas y arrastra sus clones a la Papelera para ganar tiempo.',
      bsodRestart: 'Reiniciar PC (Intentar de nuevo)',
      goodTitleBar: 'Desinstalación completada — PIPO.EXE',
      goodHeading: '✓ PIPO.EXE fue eliminado limpiamente',
      goodBody:
        'Eliminaste corazon.dll, memoria.sys y voz.dat. El ventilador de la PC vuelve a girar en silencio. El escritorio de Windows 98 vuelve a ser verde azulado... aunque ahora se siente un poco vacío.',
      goodLabel: 'Final Bueno: Desinstalación Limpia',
      goodWhisper: 'Último registro en memoria: "Gracias por jugar conmigo una última vez..."',
      goodRestart: '↺ Volver a jugar (buscar otros finales)',
      secretTitleBar: '♥ FINAL SECRETO — PIPO.EXE',
      secretHeading: '♥ Mejores Amigos Para Siempre',
      secretBody1:
        'En lugar de borrarlo, decidiste escuchar a Pipo. Todos los errores desaparecieron, el fondo se tiñó de un atardecer cálido de 1998 y Pipo dejó de tener miedo a la oscuridad del disco duro.',
      secretBody2:
        'Ahora vive felizmente en una esquina de tu escritorio, ordenando tus carpetas sin volver a molestar... mientras nunca cierres la pestaña.',
      secretLabel: 'Final Secreto: Mejores Amigos Para Siempre',
      secretRestart: '↺ Reiniciar Partida',
      statTime: 'Tiempo de partida:',
      statUnlocked: 'Finales desbloqueados:',
    },
    tab: {
      defaultTitle: 'PIPO.EXE — Por favor, no me desinstales',
      good: 'Windows 98 — Escritorio limpio',
      bad: 'ERROR FATAL 0x98 — PIPO OS',
      secret: '♥ PIPO.EXE — Mejores Amigos',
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
    passwordDisplay: 'FRIEND98',
    boot: {
      title: 'RETRO PC — WINDOWS 98',
      subtitle: 'PIPO.EXE — Please, don\'t uninstall me',
      powerBtn: '⏻ Power On PC (Audio Enabled)',
      powerHint: 'Click or press any key to boot',
      biosWarning: 'WARNING: Uninstalled virtual companion detected in C:\\Escritorio',
      biosStart: 'Starting Windows 98... (click to skip)',
      splashEdition: 'Nostalgia Edition • 1998',
      splashSkip: 'Click anywhere to skip',
    },
    desktop: {
      introBannerPrefix: '💻 WIN98: Double-click ',
      introBannerMid: ' to start (or inspect ',
      introBannerEnd: ' first).',
      invertedBanner: '⚠ PIPO INVERTED WINDOW DRAGGING! (Freeze him or wait a few seconds)',
      newPill: 'RUN ME!',
      dropPill: 'DROP HERE',
      fakePill: 'JUNK!',
      cloneFakeLabel: 'FAKE CLONE',
      cloneTooltip: 'Pipo clone — Drag to Recycle Bin or right-click to delete',
      shortcuts: {
        pipo: 'PIPO_INSTALLER.exe',
        pipoCorrupt: 'DONT_LEAVE_ME.exe',
        pc: 'My Computer',
        pcCorrupt: 'MY_HOME',
        docs: 'My Documents',
        docsCorrupt: 'KEEP_OUT.dir',
        recycle: 'Recycle Bin',
        recycleCorrupt: 'IT_HURTS',
        leeme: 'README.txt',
        leemeCorrupt: 'STAY.txt',
        taskmgr: 'Task Manager',
        taskmgrCorrupt: 'NO_FREEZING',
        cmd: 'CMD Prompt',
        cmdCorrupt: 'FORBIDDEN.cmd',
      },
      ctx: {
        openPc: 'Open My Computer',
        taskmgr: 'Task Manager',
        openCmd: 'Open CMD Prompt',
        refresh: 'Refresh Desktop',
        refreshedToast: 'Desktop refreshed.',
        pauseOptions: 'Pause / Options / Language',
        openFile: (name) => `Open ${name}`,
        sendToTrash: '🗑 Send to Recycle Bin (-7% Control)',
      },
      fakeShutdown: {
        shuttingDown: 'Shutting down Windows 98...',
        safeToTurnOff: 'It is now safe to turn off your computer.',
        prankTitle: 'HAHAHA! JUST KIDDING!',
        prankSub: 'YOU ARE NOT LEAVING THAT EASILY!',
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
      pauseTooltip: 'Pause, Options & Language (Esc)',
      startMenu: {
        programs: 'Programs',
        explorer: 'File Explorer',
        notepad: 'Notepad',
        taskmgr: 'Task Manager',
        cmd: 'CMD Prompt',
        pauseAndOptions: 'Pause, Options & Endings...',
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
      tabHelp: 'Controls',
      languageLabel: 'Language / Idioma',
      sfxVolume: 'SFX & Ambience Volume',
      voiceVolume: 'Pipo Voice Volume',
      testAudio: '🔊 Test sound',
      reduceGlitch: 'Disable glitch, flicker & screen shake effects (Accessibility)',
      endingsHeader: (c) => `Unlocked Endings (${c}/3)`,
      lockedEnding: '??? (Locked)',
      endingNames: {
        good: 'Clean Uninstall',
        bad: 'Blue Screen of Death (BSOD)',
        secret: 'Best Friends Forever',
      },
      endingDescs: {
        good: 'You deleted corazon.dll, memoria.sys, and voz.dat before Pipo took full control.',
        bad: 'System Control reached 100% and Pipo hijacked Windows 98 forever.',
        secret: 'You chose to accept Pipo instead of deleting him. He now lives happily on your desktop.',
      },
      endingHints: {
        good: 'Hint: Delete all 3 of Pipo\'s core files.',
        bad: 'Hint: Let System Control reach 100%.',
        secret: 'Hint: Read the files inside My Documents carefully...',
      },
      helpItems: [
        { key: 'Esc', desc: 'Open or close the pause and options menu.' },
        { key: 'Task Manager', desc: 'Freeze PIPO.EXE for 6.5s to stop attacks and expose fake clones.' },
        { key: 'Drag → Recycle Bin', desc: 'Crush fake clones to reduce Pipo\'s Control by -7%.' },
        { key: 'CMD Prompt', desc: 'Run "unlock FRIEND98" and "del voz.dat" while Pipo is frozen.' },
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
      tasks: [
        'Run PIPO_INSTALLER.exe',
        'Check clues in My Documents',
        'Delete corazon.dll (Respaldo)',
        'Unlock C:\\Sistema (password in notes)',
        'Delete memoria.sys (C:\\Sistema)',
        'Freeze Pipo + run "del voz.dat" in CMD',
      ],
      scribble: '✎ STOP LISTENING TO MARTIN! — Pipo',
    },
    explorer: {
      up: '▲ Up',
      address: 'Address:',
      deleteBtn: '🗑 Delete',
      foldersTitle: 'Folders',
      quickFolders: {
        pc: 'My Computer (C:\\)',
        desktop: 'Desktop',
        docs: 'My Documents',
        backup: 'Respaldo',
        system: 'Sistema',
      },
      lockedTitle: 'C:\\Sistema is password protected',
      lockedDesc: 'Enter the administrator password to access core system files.',
      passwordPlaceholder: 'Password...',
      unlockBtn: 'Unlock',
      wrongPassword: 'Wrong password. Hint: check "notas_viejas.txt" in My Documents.',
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
      freezeBtn: '❄ Freeze PIPO.EXE (6.5s)',
      freezeHint:
        'Freezing stops attacks, stabilizes the Delete button, reveals fake clones, and lets you delete voz.dat in CMD.',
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
      welcome3: 'Type "help" to list available commands (unlock, del, kill pipo, status).',
      helpLines: [
        'Available commands:',
        '  status             - Show PIPO.EXE status and its 3 core files',
        '  dir                - List files in the current folder',
        '  cd <folder>        - Change directory (e.g. cd Mis Documentos)',
        '  unlock <password>  - Unlock the C:\\Sistema folder',
        '  del <file>         - Delete a file (must freeze Pipo for voz.dat)',
        '  kill pipo          - Attempt force kill / diagnostics',
        '  hug                - Send a friendly signal to PIPO.EXE',
        '  cls                - Clear screen',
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
      dirDenied: 'ACCESS DENIED: C:\\Sistema is locked.',
      dirDeniedHint: 'Use "unlock <password>" (check notas_viejas.txt in My Documents).',
      dirHeader: (cwd) => ` Directory of ${cwd}`,
      dirBlockedTag: ' [LOCKED]',
      cdNotFound: (arg) => `Directory "${arg}" not found.`,
      unlockUsage: 'Usage: unlock <password>',
      unlockOk: 'C:\\Sistema UNLOCKED successfully.',
      unlockOk2: 'You can now access memoria.sys and voz.dat in Explorer or here in CMD.',
      unlockBad: 'Invalid password. Check C:\\Mis Documentos\\notas_viejas.txt.',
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
      unknownCmd: (c) => `"${c}" is not recognized as an internal command. Type "help".`,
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
I left PIPO_INSTALLER.exe right on the desktop.
It was an experimental virtual pet I downloaded from a forum.

He's super sweet at first, but if you get tired of him...
check "My Documents" for my technical notes on how to
fully uninstall him (the normal button doesn't work).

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
* Use TASK MANAGER to FREEZE Pipo for 6.5 seconds.
  While frozen, he can't dodge clicks or sabotage you,
  and his fake clones are exposed.
* If Pipo spawns junk clone files, DRAG THEM TO THE RECYCLE BIN
  to lower his System Control level.
* The password for C:\\Sistema is written in "notas_viejas.txt".`,
      notas: `MARTIN'S OLD NOTES
----------------------
Grocery list: 3.5" floppy disks, correction tape, coffee.

C:\\Sistema PASSWORD:
>> FRIEND98 <<  (or AMIGO98)

(Note: If Pipo catches you reading this, he will try to
overwrite the password live. Freeze him in Task Manager
and click "Restore original" if he ruins it.)

USEFUL CMD COMMANDS:
  unlock FRIEND98  -> Unlocks C:\\Sistema
  del voz.dat      -> Deletes voz.dat (ONLY while Pipo is frozen!)
  kill pipo        -> Force terminate attempt / diagnostics`,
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
OVERRIDE_METHOD=CMD -> "del voz.dat" WHILE PROCESS IS FROZEN
NOTE=Task Manager can freeze PIPO.EXE for 6.5 seconds.`,
      logErrores: `[00:01:12] PIPO.EXE launched. Emotional state: HAPPY.
[00:04:45] User opened uninstall notes folder.
[00:04:46] WARNING: Digital heart rate elevated.
[00:05:01] ERROR_LONELINESS: Disabling close button.
[00:05:19] Module voz.dat pinned to kernel. Deletable only via CMD while frozen.`,
      vacaciones: `    \\  |  /
  --- ( ) ---   Summer 1998
    /  |  \\
  ~~~~~~~~~~~~~
 ~   /\\   /\\   ~   The beach before installing Pipo.
~~~~~~~~~~~~~~~~~`,
      cloneContent:
        'DONT DELETE ME DONT DELETE ME DONT DELETE ME\n(Hint: Drag me to the Recycle Bin to lower Pipo\'s control.)',
      cloneOriginal: 'Fake file spawned by PIPO.EXE. Drag it to Recycle Bin to buy time.',
      errNotFound: 'File does not exist.',
      errFolder: 'System folders cannot be deleted.',
      errInstaller:
        'PIPO_INSTALLER.exe is protected. You must delete his 3 core files (corazon.dll, memoria.sys, voz.dat).',
      errSystemLocked: 'Access denied: C:\\Sistema is password protected.',
      errVozExplorer:
        'ERROR 0x098: voz.dat is IN USE by PIPO.EXE. Freeze Pipo in Task Manager and run "del voz.dat" in CMD.',
      errVozNotFrozen:
        'ACCESS DENIED: PIPO.EXE is actively locking voz.dat. Freeze the process in Task Manager first!',
    },
    alerts: {
      cloneTrashed: 'Clone crushed in Recycle Bin (-7% Pipo Control)',
      pipoFrozen: 'PIPO.EXE FROZEN for 6.5s — Act fast!',
      cursorInverted: 'ALERT! Pipo temporarily inverted window dragging',
      rogueMinimized: (title) => `PIPO_MOUSE minimized "${title}"!`,
    },
    pipo: {
      tooltip: 'PIPO.EXE — Click to interact',
      closeBubbleTitle: 'Close Pipo',
      greeting:
        'Hiii! I\'m PIPO, your 1998 desktop assistant! So happy to see someone after all these years! Click me anytime to chat.',
      frozenClick: 'Bzzz... *static*... d-don\'t... touch... me!',
      phase1Clicks: [
        'Hehe, that tickles! I love this retro desktop.',
        'Did you know I can organize all your files? You\'ll never have to use this PC alone again!',
        'Hey... don\'t open "My Documents", okay? Just boring old papers from Martin in there.',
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
      bsodBullet3: (c) => `* Bad Ending unlocked: Blue Screen of Death (${c}/3 endings).`,
      bsodHint:
        'Tip: Freeze Pipo in Task Manager and drag his fake clones into the Recycle Bin to buy time.',
      bsodRestart: 'Reboot PC (Try Again)',
      goodTitleBar: 'Uninstallation Complete — PIPO.EXE',
      goodHeading: '✓ PIPO.EXE was cleanly removed',
      goodBody:
        'You deleted corazon.dll, memoria.sys, and voz.dat. The PC fan settles into a quiet hum. The Windows 98 desktop is calm teal again... though it feels a little empty now.',
      goodLabel: 'Good Ending: Clean Uninstall',
      goodWhisper: 'Final memory log: "Thank you for playing with me one last time..."',
      goodRestart: '↺ Play Again (find other endings)',
      secretTitleBar: '♥ SECRET ENDING — PIPO.EXE',
      secretHeading: '♥ Best Friends Forever',
      secretBody1:
        'Instead of deleting him, you chose to listen to Pipo. Every error vanished, the wallpaper turned into a warm 1998 sunset, and Pipo stopped being afraid of the dark hard drive.',
      secretBody2:
        'He now lives happily in the corner of your desktop, tidying up your folders peacefully... as long as you never close the tab.',
      secretLabel: 'Secret Ending: Best Friends Forever',
      secretRestart: '↺ Restart Game',
      statTime: 'Play time:',
      statUnlocked: 'Endings unlocked:',
    },
    tab: {
      defaultTitle: 'PIPO.EXE — Please, don\'t uninstall me',
      good: 'Windows 98 — Clean Desktop',
      bad: 'FATAL ERROR 0x98 — PIPO OS',
      secret: '♥ PIPO.EXE — Best Friends',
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
    passwordDisplay: 'AMIGO98',
    boot: {
      title: 'PC RETRÔ — WINDOWS 98',
      subtitle: 'PIPO.EXE — Por favor, não me desinstale',
      powerBtn: '⏻ Ligar PC (Áudio ativado)',
      powerHint: 'Clique ou pressione qualquer tecla para iniciar',
      biosWarning: 'AVISO: Companheiro virtual não desinstalado em C:\\Escritorio',
      biosStart: 'Iniciando Windows 98... (clique para pular)',
      splashEdition: 'Edição Nostalgia • 1998',
      splashSkip: 'Clique em qualquer lugar para pular',
    },
    desktop: {
      introBannerPrefix: '💻 WIN98: Dê um duplo clique em ',
      introBannerMid: ' para começar (ou leia ',
      introBannerEnd: ' antes).',
      invertedBanner: '⚠ O PIPO INVERTEU O ARRASTO DAS JANELAS! (Congele-o ou aguarde alguns segundos)',
      newPill: 'EXECUTAR!',
      dropPill: 'SOLTE AQUI',
      fakePill: 'LIXO!',
      cloneFakeLabel: 'CLONE FALSO',
      cloneTooltip: 'Clone do Pipo — Arraste para a Lixeira ou clique direito para apagar',
      shortcuts: {
        pipo: 'PIPO_INSTALLER.exe',
        pipoCorrupt: 'NAO_ME_DEIXE.exe',
        pc: 'Meu Computador',
        pcCorrupt: 'MINHA_CASA',
        docs: 'Meus Documentos',
        docsCorrupt: 'NAO_ENTRE.dir',
        recycle: 'Lixeira',
        recycleCorrupt: 'DOI_MUITO',
        leeme: 'LEIA-ME.txt',
        leemeCorrupt: 'FICA_AQUI.txt',
        taskmgr: 'Gerenc. Tarefas',
        taskmgrCorrupt: 'NAO_CONGELAR',
        cmd: 'Prompt CMD',
        cmdCorrupt: 'PROIBIDO.cmd',
      },
      ctx: {
        openPc: 'Abrir Meu Computador',
        taskmgr: 'Gerenciador de Tarefas',
        openCmd: 'Abrir Prompt CMD',
        refresh: 'Atualizar área de trabalho',
        refreshedToast: 'Área de trabalho atualizada.',
        pauseOptions: 'Pausa / Opções / Idioma',
        openFile: (name) => `Abrir ${name}`,
        sendToTrash: '🗑 Enviar para a Lixeira (-7% Controle)',
      },
      fakeShutdown: {
        shuttingDown: 'Desligando o Windows 98...',
        safeToTurnOff: 'Seu computador já pode ser desligado com segurança.',
        prankTitle: 'HAHAHA! PEGADINHA!',
        prankSub: 'VOCÊ NÃO VAI SAIR DAQUI TÃO FÁCIL!',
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
      pauseTooltip: 'Pausa, Opções e Idioma (Esc)',
      startMenu: {
        programs: 'Programas',
        explorer: 'Explorador de Arquivos',
        notepad: 'Bloco de Notas',
        taskmgr: 'Gerenciador de Tarefas',
        cmd: 'Prompt CMD',
        pauseAndOptions: 'Pausa, Opções e Finais...',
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
      tabHelp: 'Controles',
      languageLabel: 'Idioma / Language',
      sfxVolume: 'Volume de Efeitos e Ambiente',
      voiceVolume: 'Volume das Vozes do Pipo',
      testAudio: '🔊 Testar som',
      reduceGlitch: 'Desativar efeitos de glitch, piscadas e tremores (Acessibilidade)',
      endingsHeader: (c) => `Finais Desbloqueados (${c}/3)`,
      lockedEnding: '??? (Bloqueado)',
      endingNames: {
        good: 'Desinstalação Limpa',
        bad: 'Tela Azul da Morte (BSOD)',
        secret: 'Melhores Amigos Para Sempre',
      },
      endingDescs: {
        good: 'Você apagou corazon.dll, memoria.sys e voz.dat antes que o Pipo assumisse o controle.',
        bad: 'O Controle do Sistema chegou a 100% e o Pipo sequestrou o Windows 98 para sempre.',
        secret: 'Você escolheu aceitar o Pipo em vez de apagá-lo. Agora ele vive feliz na sua tela.',
      },
      endingHints: {
        good: 'Dica: Exclua os 3 arquivos núcleo do Pipo.',
        bad: 'Dica: Deixe o Controle do Sistema chegar a 100%.',
        secret: 'Dica: Leia com atenção os arquivos em Meus Documentos...',
      },
      helpItems: [
        { key: 'Esc', desc: 'Abrir ou fechar o menu de pausa e opções.' },
        { key: 'Gerenc. Tarefas', desc: 'Congela o PIPO.EXE por 6.5s para parar ataques e revelar clones.' },
        { key: 'Arrastar → Lixeira', desc: 'Tritura clones falsos para reduzir -7% do Controle do Pipo.' },
        { key: 'Prompt CMD', desc: 'Use "unlock AMIGO98" e "del voz.dat" enquanto o Pipo estiver congelado.' },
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
      tasks: [
        'Executar PIPO_INSTALLER.exe',
        'Procurar pistas em Meus Documentos',
        'Excluir corazon.dll (Respaldo)',
        'Desbloquear C:\\Sistema (senha nas notas)',
        'Excluir memoria.sys (C:\\Sistema)',
        'Congelar Pipo + "del voz.dat" no CMD',
      ],
      scribble: '✎ NÃO DÊ OUVIDOS AO MARTIM! — Pipo',
    },
    explorer: {
      up: '▲ Subir',
      address: 'Endereço:',
      deleteBtn: '🗑 Excluir',
      foldersTitle: 'Pastas',
      quickFolders: {
        pc: 'Meu PC (C:\\)',
        desktop: 'Área de Trab.',
        docs: 'Meus Documentos',
        backup: 'Respaldo',
        system: 'Sistema',
      },
      lockedTitle: 'C:\\Sistema está protegida',
      lockedDesc: 'Digite a senha de administrador para acessar os arquivos núcleo.',
      passwordPlaceholder: 'Senha...',
      unlockBtn: 'Desbloquear',
      wrongPassword: 'Senha incorreta. Dica: veja "notas_viejas.txt" em Meus Documentos.',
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
      freezeBtn: '❄ Congelar PIPO.EXE (6.5s)',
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
      welcome3: 'Digite "help" para ver os comandos disponíveis (unlock, del, kill pipo, status).',
      helpLines: [
        'Comandos disponíveis:',
        '  status             - Mostra o estado do PIPO.EXE e seus 3 núcleos',
        '  dir                - Lista os arquivos da pasta atual',
        '  cd <pasta>         - Muda de diretório (ex: cd Mis Documentos)',
        '  unlock <senha>     - Desbloqueia a pasta C:\\Sistema',
        '  del <arquivo>      - Exclui um arquivo (requer congelar para voz.dat)',
        '  kill pipo          - Tentativa de encerramento forçado / diagnóstico',
        '  abraco             - Enviar um sinal amigável ao PIPO.EXE',
        '  cls                - Limpar tela',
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
      dirDenied: 'ACESSO NEGADO: C:\\Sistema está bloqueada.',
      dirDeniedHint: 'Use "unlock <senha>" (veja notas_viejas.txt em Meus Documentos).',
      dirHeader: (cwd) => ` Diretório de ${cwd}`,
      dirBlockedTag: ' [BLOQUEADO]',
      cdNotFound: (arg) => `Diretório "${arg}" não encontrado.`,
      unlockUsage: 'Uso: unlock <senha>',
      unlockOk: 'C:\\Sistema DESBLOQUEADA com sucesso.',
      unlockOk2: 'Agora você pode acessar memoria.sys e voz.dat no Explorador ou aqui no CMD.',
      unlockBad: 'Senha inválida. Veja C:\\Mis Documentos\\notas_viejas.txt.',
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
      unknownCmd: (c) => `"${c}" não é reconhecido como um comando interno. Digite "help".`,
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
Deixei o instalador PIPO_INSTALLER.exe na área de trabalho.
Era um bichinho virtual experimental que baixei de um fórum.

No começo ele é super fofo, mas se você cansar dele...
em "Meus Documentos" deixei minhas anotações técnicas de
como desinstalá-lo por completo (o botão normal não funciona).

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
* Use o GERENCIADOR DE TAREFAS para CONGELAR o Pipo por 6.5 segundos.
  Enquanto congelado, ele não desvia cliques nem sabota você,
  e os clones falsos ficam evidentes.
* Se o Pipo criar arquivos clonados/lixo, ARRASTE-OS PARA A LIXEIRA
  para diminuir o nível de Controle do Sistema dele.
* A senha de C:\\Sistema está anotada em "notas_viejas.txt".`,
      notas: `NOTAS ANTIGAS DO MARTIM
----------------------
Lista de compras: disquetes 3.5", fita corretiva, café.

SENHA DE C:\\Sistema:
>> AMIGO98 <<

(Nota: Se o Pipo perceber que você está lendo isto, vai tentar
apagar a senha ao vivo. Congele-o no Gerenciador de Tarefas
e clique em "Restaurar original" se ele estragar o texto.)

COMANDOS ÚTEIS DO PROMPT CMD:
  unlock AMIGO98   -> Desbloqueia C:\\Sistema
  del voz.dat      -> Apaga voz.dat (APENAS com o Pipo congelado!)
  kill pipo        -> Tentativa de encerramento / diagnóstico`,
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
OVERRIDE_METHOD=CMD -> "del voz.dat" WHILE PROCESS IS FROZEN
NOTE=O Gerenciador de Tarefas pode congelar o PIPO.EXE por 6.5s.`,
      logErrores: `[00:01:12] PIPO.EXE iniciado. Estado emocional: FELIZ.
[00:04:45] Usuário abriu a pasta de desinstalação.
[00:04:46] AVISO: Batimento cardíaco digital elevado.
[00:05:01] ERRO_SOLIDAO: Bloqueando botão de fechar.
[00:05:19] Módulo voz.dat preso ao kernel. Só pode ser apagado via CMD sob congelamento.`,
      vacaciones: `    \\  |  /
  --- ( ) ---   Verão de 1998
    /  |  \\
  ~~~~~~~~~~~~~
 ~   /\\   /\\   ~   A praia antes de instalar o Pipo.
~~~~~~~~~~~~~~~~~`,
      cloneContent:
        'NAO ME APAGUE NAO ME APAGUE NAO ME APAGUE\n(Dica: Arraste-me para a Lixeira para diminuir o controle do Pipo.)',
      cloneOriginal:
        'Arquivo falso criado pelo PIPO.EXE. Arraste para a Lixeira para ganhar tempo.',
      errNotFound: 'O arquivo não existe.',
      errFolder: 'Pastas do sistema não podem ser excluídas.',
      errInstaller:
        'PIPO_INSTALLER.exe está protegido. Você precisa apagar os 3 arquivos núcleo (corazon.dll, memoria.sys, voz.dat).',
      errSystemLocked: 'Acesso negado: C:\\Sistema está protegida por senha.',
      errVozExplorer:
        'ERRO 0x098: voz.dat está EM USO pelo PIPO.EXE. Congele o Pipo no Gerenciador de Tarefas e execute "del voz.dat" no CMD.',
      errVozNotFrozen:
        'ACESSO NEGADO: PIPO.EXE está travando voz.dat em tempo real. Congele o processo no Gerenciador de Tarefas primeiro!',
    },
    alerts: {
      cloneTrashed: 'Clone triturado na Lixeira (-7% Controle do Pipo)',
      pipoFrozen: 'PIPO.EXE CONGELADO por 6.5s — Aproveite agora!',
      cursorInverted: 'ALERTA! O Pipo inverteu o arrasto das janelas temporariamente',
      rogueMinimized: (title) => `PIPO_MOUSE minimizou "${title}"!`,
    },
    pipo: {
      tooltip: 'PIPO.EXE — Clique para interagir',
      closeBubbleTitle: 'Fechar o Pipo',
      greeting:
        'Oiiii! Eu sou o PIPO, seu assistente de 1998! Que alegria ver você depois de tantos anos! Clique em mim quando quiser conversar.',
      frozenClick: 'Bzzz... *estática*... n-não... me... toque!',
      phase1Clicks: [
        'Hehe, isso faz cócegas! Eu amo essa área de trabalho retrô.',
        'Sabia que posso organizar seus arquivos? Você nunca mais vai usar este PC sozinho!',
        'Ei... não abre "Meus Documentos", tá? Só tem uns papéis chatos do Martim lá.',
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
      bsodBullet3: (c) => `* Final Ruim desbloqueado: Tela Azul da Morte (${c}/3 finais).`,
      bsodHint:
        'Dica: Congele o Pipo no Gerenciador de Tarefas e arraste os clones dele para a Lixeira para ganhar tempo.',
      bsodRestart: 'Reiniciar PC (Tentar novamente)',
      goodTitleBar: 'Desinstalação concluída — PIPO.EXE',
      goodHeading: '✓ PIPO.EXE foi removido com sucesso',
      goodBody:
        'Você apagou corazon.dll, memoria.sys e voz.dat. A ventoinha do PC volta a girar em silêncio. A área de trabalho do Windows 98 volta ao azul-esverdeado calmo... embora agora pareça um pouco vazia.',
      goodLabel: 'Final Bom: Desinstalação Limpa',
      goodWhisper: 'Último registro na memória: "Obrigado por brincar comigo uma última vez..."',
      goodRestart: '↺ Jogar novamente (buscar outros finais)',
      secretTitleBar: '♥ FINAL SECRETO — PIPO.EXE',
      secretHeading: '♥ Melhores Amigos Para Sempre',
      secretBody1:
        'Em vez de apagá-lo, você decidiu ouvir o Pipo. Todos os erros desapareceram, o papel de parede ganhou um pôr do sol acolhedor de 1998 e o Pipo perdeu o medo do escuro do HD.',
      secretBody2:
        'Agora ele vive feliz num cantinho da sua área de trabalho, organizando suas pastas sem atrapalhar... contanto que você nunca feche a aba.',
      secretLabel: 'Final Secreto: Melhores Amigos Para Sempre',
      secretRestart: '↺ Reiniciar Jogo',
      statTime: 'Tempo de partida:',
      statUnlocked: 'Finais desbloqueados:',
    },
    tab: {
      defaultTitle: 'PIPO.EXE — Por favor, não me desinstale',
      good: 'Windows 98 — Área de trabalho limpa',
      bad: 'ERRO FATAL 0x98 — PIPO OS',
      secret: '♥ PIPO.EXE — Melhores Amigos',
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
