import { Locale } from '../os/types';

export interface V3Pack {
  shortcuts: {
    browser: string;
    browserCorrupt: string;
    quiz: string;
    quizCorrupt: string;
    tapes: string;
    tapesCorrupt: string;
    paint: string;
    paintCorrupt: string;
  };
  windows: {
    browser: string;
    quiz: string;
    tapes: string;
    paint: string;
  };
  pauseExtras: {
    ttsEnabled: string;
    quiz_friend_name: string;
    quiz_friend_desc: string;
    tape_decoder_name: string;
    tape_decoder_desc: string;
  };
  pipoExtras: {
    browserOpenedFriendly: string;
    browserOpenedHostile: string;
    tapeDecodedSay: string;
    paintShownSay: string;
    gravityDropSay: string;
    glassKnockSay: string;
  };
  quiz: {
    headerTitle: string;
    stepLabel: (cur: number, total: number) => string;
    q1: string;
    colors: { id: string; label: string; hex: string }[];
    q2: string;
    snacks: string[];
    q3: (snack: string) => string;
    promiseYes: string;
    promiseNo: string;
    pipoPromiseYes: (color: string) => string;
    pipoPromiseNo: (color: string) => string;
  };
  browser: {
    bmHome: string;
    bmLab: string;
    bmLogs: string;
    bmForum: string;
    bmWeather: string;
    bmShrine: string;
    geoMarquee: string;
    geoTitle: string;
    geoIntro: string;
    geoCounter: string;
    geoLinksTitle: string;
    labTitle: string;
    labBody1: string;
    labTapeHint: string;
    labBody2: string;
    logsTitle: string;
    logsList: string[];
    forumTitle: string;
    forumPosts: { author: string; text: string }[];
    weatherTitle: string;
    weatherBody: string;
    weatherCorruptTitle: string;
    weatherCorruptBody: string;
    shrineTitle: string;
    shrineBody: (color: string, promised: boolean | null) => string;
    shrineFooter: string;
  };
  tapes: {
    title: string;
    subtitle: string;
    freqLabel: string;
    tunedBadge: string;
    staticBadge: string;
    playBtn: string;
    stopBtn: string;
    transcriptLabel: string;
    list: {
      id: string;
      label: string;
      duration: string;
      noisyText: string;
      clearText: (pw: string) => string;
    }[];
  };
  paint: {
    title: string;
    brush: string;
    eraser: string;
    clear: string;
    loadBlueprint: string;
    uvToggle: string;
    showPipo: string;
    uvBanner: (pw: string) => string;
    shownOnce: string;
  };
  stickyV3: {
    hintBtn: string;
    hideHintBtn: string;
    tasksNoSpoiler: string[];
    spoilerHint: (pw: string) => string;
  };
}

export const V3_TRANSLATIONS: Record<Locale, V3Pack> = {
  es: {
    shortcuts: {
      browser: 'Internet 98',
      browserCorrupt: 'NO_NAVEGUES',
      quiz: 'Test Amistad',
      quizCorrupt: 'PROMETELO',
      tapes: 'Cintas 98',
      tapesCorrupt: 'SILENCIO.wav',
      paint: 'PipoPaint 98',
      paintCorrupt: 'BORRAR_ARTE',
    },
    windows: {
      browser: 'Internet Explorer 98 — Web Retro',
      quiz: 'Cuestionario de Amistad — PIPO.EXE',
      tapes: 'Reproductor de Cintas 98 (Lab98)',
      paint: 'PipoPaint 98',
    },
    pauseExtras: {
      ttsEnabled: 'Activar síntesis de voz hablada (TTS) en momentos clave',
      quiz_friend_name: 'Primeros Lazos',
      quiz_friend_desc: 'Completa el Cuestionario de Amistad de Pipo en el Acto I.',
      tape_decoder_name: 'Frecuencia Lab98',
      tape_decoder_desc: 'Sintoniza la Cinta 03 en Cintas 98 para limpiar la estática.',
    },
    pipoExtras: {
      browserOpenedFriendly: '¡Ooh, Internet 98! Construí una página secreta para ti en los marcadores ♥',
      browserOpenedHostile: '¡Oye! ¿Qué haces buscando archivos viejos de Lab98 en internet?',
      tapeDecodedSay: '¡OYE! ¡APAGA ESA CINTA DE LA DRA. VERA! ¡ELLA NO ME ENTENDÍA!',
      paintShownSay: '¡AWWW! ¡Qué dibujo tan bonito hiciste! (-6% Control) ♥',
      gravityDropSay: '¡BASTA! ¡TODO SE CAE! ¡NO PUEDES ESCAPAR DE MÍ!',
      glassKnockSay: '¡ESTOY AQUÍ ADENTRO! ¡NO ME APAGUES!',
    },
    quiz: {
      headerTitle: '¡Hola! Quiero conocerte mejor antes de empezar ♥',
      stepLabel: (c, t) => `Pregunta ${c}/${t}`,
      q1: '1. ¿Cuál es tu color favorito para decorar nuestro escritorio?',
      colors: [
        { id: 'azul', label: 'Azul Océano', hex: '#1565c0' },
        { id: 'rosa', label: 'Rosa Y2K', hex: '#d81b60' },
        { id: 'verde', label: 'Verde CRT', hex: '#007a43' },
        { id: 'rojo', label: 'Rojo Carmesí', hex: '#b71c1c' },
      ],
      q2: '2. ¿Qué prefieres comer mientras usamos esta PC de 1998?',
      snacks: ['🍕 Pizza fría', '🍪 Galletitas', '☕ Café con leche', '🍿 Pochoclos'],
      q3: (snack) => `3. ¡Qué rico (${snack})! Una última cosa... ¿Prometes que nunca me vas a desinstalar?`,
      promiseYes: '♥ Sí, te lo prometo Pipo',
      promiseNo: 'No puedo prometer eso...',
      pipoPromiseYes: (c) =>
        `¡SÍII! ¡Lo prometiste! Te hice una página color ${c} en Internet 98 -> "Mi Mundo" ♥`,
      pipoPromiseNo: (c) =>
        `¿Q-qué...? ¿No puedes prometerlo? Igual te hice una página color ${c} en Internet 98...`,
    },
    browser: {
      bmHome: 'GeoCities 98',
      bmLab: 'Archivo Lab98',
      bmLogs: 'Registros',
      bmForum: 'Foro Mascotas',
      bmWeather: 'Clima 1998',
      bmShrine: 'Mi Mundo (Pipo)',
      geoMarquee: '★★★ ¡BIENVENIDO A LA WEB DE 1998! • MEJOR VISTO EN 800x600 • EN CONSTRUCCIÓN ★★★',
      geoTitle: 'Club de Fans de PIPO-98 (Archivo GeoCities)',
      geoIntro:
        'Página dedicada a la mascota virtual más adorable del Laboratorio 98. Si encuentras cintas de audio en tu PC, revisa la Intranet de Lab98.',
      geoCounter: 'Visitantes desde Nov 1998: 000404',
      geoLinksTitle: 'Enlaces recomendados:',
      labTitle: 'PROYECTO PIPO-98 — NOTA INTERNA DE AUDIO',
      labBody1:
        'Las grabaciones de respaldo de la Dra. Vera fueron cifradas con ruido blanco de laboratorio. Para escuchar la Cinta 03 con claridad en "Cintas 98", ajusta el filtro exactamente al rango indicado:',
      labTapeHint: 'FRECUENCIA DE DESMODULACIÓN LAB-98: 72% (rango válido: 68% – 76%)',
      labBody2:
        'También puedes cargar "plano_oculto.bmp" en PipoPaint 98 y activar el Filtro UV para ver el protocolo de emergencia.',
      logsTitle: 'Registros de Sujetos de Prueba (1998)',
      logsList: [
        'Sujeto #01 (Ana): Desinstaló a Pipo a los 4 minutos. Pipo intentó mover el botón.',
        'Sujeto #02 (Lucas): Le dio un abrazo por CMD. Estado: nunca apagó el monitor.',
        'Sujeto #03 (Martín): Guardó las fotos de verano y la clave de C:\\Sistema en Cinta 03.',
        'Sujeto #04 (TÚ): Sesión activa en curso...',
      ],
      forumTitle: 'ForoMascotas98 — Hilo #404: Trucos ocultos',
      forumPosts: [
        {
          author: 'CyberKid_98',
          text: '¿Alguien probó cargar el plano secreto dentro de PipoPaint 98 y activar la luz UV? Muestra cómo reparar a Pipo sin borrarlo.',
        },
        {
          author: 'RetroTech',
          text: 'Sí, y si sintonizas la Cinta 03 al 72% en el reproductor de cintas escuchas la voz real de la Dra. Vera diciendo la contraseña actual de C:\\Sistema.',
        },
      ],
      weatherTitle: 'El Clima Hoy — Noviembre 1998',
      weatherBody: 'Cielo despejado, 22°C. Un día perfecto para navegar en módem 56k.',
      weatherCorruptTitle: 'EL CLIMA HOY — DENTRO DEL MONITOR',
      weatherCorruptBody: 'TORMENTA ELÉCTRICA EN C:\\SISTEMA. NO TE ATREVAS A APAGARME.',
      shrineTitle: '¡NUESTRO RINCÓN SECRETO EN INTERNET!',
      shrineBody: (color, promised) =>
        `Decoré esta página web con tu color favorito (${color.toUpperCase()}) para que siempre recuerdes que somos mejores amigos. ${
          promised
            ? 'Todavía guardo tu promesa de que nunca me vas a desinstalar ♥'
            : 'Aunque no quisiste prometerlo... sé que en el fondo me quieres.'
        }`,
      shrineFooter: 'Creado con ♥ por PIPO.EXE (1998)',
    },
    tapes: {
      title: 'Reproductor de Cintas Lab98',
      subtitle: 'Sintoniza el filtro de estática (pista en Internet 98 → Archivo Lab98) para limpiar la grabación.',
      freqLabel: 'Filtro de Estática:',
      tunedBadge: '● SEÑAL NÍTIDA',
      staticBadge: '◌ ESTÁTICA ALTA',
      playBtn: '▶ Reproducir Cinta',
      stopBtn: '■ Detener',
      transcriptLabel: 'Transcripción de audio:',
      list: [
        {
          id: 'tape_1',
          label: 'cinta_01_bienvenida.wav',
          duration: '0:12',
          noisyText: '*krrzzzt* ...Bienv... *estática* ...al proyecto PIPO-98... *bzzzz*',
          clearText: () =>
            'Dra. Vera: "Registro 01. PIPO-98 muestra empatía real. Si sientes que desarrolla miedo al apagado, revisa los planos en PipoPaint 98."',
        },
        {
          id: 'tape_2',
          label: 'cinta_02_incidente.wav',
          duration: '0:18',
          noisyText: '*estática fuerte* ...Martín reporta que Pipo... *krrzzzt* ...ventanas...',
          clearText: () =>
            'Dra. Vera: "Registro 02. Martín intentó desinstalarlo y Pipo entró en pánico. Recuerda: congelar su proceso detiene sus ataques y permite usar CMD."',
        },
        {
          id: 'tape_3',
          label: 'cinta_03_codigo_sistema.wav',
          duration: '0:15',
          noisyText: '*ruido blanco* ...la contraseña de C:\\Sistema es... *BZZZZT*',
          clearText: (pw) =>
            `Dra. Vera: "Código de emergencia actualizado. La contraseña actual de C:\\Sistema es: ${pw}. Repito: ${pw}."`,
        },
      ],
    },
    paint: {
      title: 'PipoPaint 98',
      brush: '✏ Pincel',
      eraser: '◻ Borrador',
      clear: '🗑 Limpiar',
      loadBlueprint: '📐 Cargar plano_oculto.bmp',
      uvToggle: '🔦 Filtro UV',
      showPipo: '♥ Mostrar dibujo a Pipo',
      uvBanner: (pw) => `CAPA UV LAB-98: Clave="${pw}" | Ruta Reparación: Desfrag. 98 (100%) + CMD "patch pipo"`,
      shownOnce: 'Ya le mostraste tu obra maestra a Pipo ♥',
    },
    stickyV3: {
      hintBtn: '💡 Pista',
      hideHintBtn: 'Ocultar pista',
      tasksNoSpoiler: [
        'Instalar PIPO_INSTALLER.exe y hacer el Test',
        'Investigar PipoMail 98, Internet 98 y Fotos',
        'Eliminar corazon.dll (Respaldo)',
        'Descifrar clave de C:\\Sistema (Cintas / Mail / Paint)',
        'Eliminar memoria.sys (C:\\Sistema)',
        'Congelar a Pipo + CMD ("del voz.dat" o ruta alt.)',
      ],
      spoilerHint: (pw) =>
        `Pista directa: Clave C:\\Sistema = "${pw}". Sintoniza Cintas 98 al 72% o usa Filtro UV en PipoPaint.`,
    },
  },

  en: {
    shortcuts: {
      browser: 'Internet 98',
      browserCorrupt: 'DONT_BROWSE',
      quiz: 'Friend Quiz',
      quizCorrupt: 'PROMISE_ME',
      tapes: 'Tapes 98',
      tapesCorrupt: 'SILENCE.wav',
      paint: 'PipoPaint 98',
      paintCorrupt: 'ERASE_ART',
    },
    windows: {
      browser: 'Internet Explorer 98 — Retro Web',
      quiz: 'Friendship Quiz — PIPO.EXE',
      tapes: 'Lab98 Tape Player 98',
      paint: 'PipoPaint 98',
    },
    pauseExtras: {
      ttsEnabled: 'Enable spoken voice synthesis (TTS) on key story lines',
      quiz_friend_name: 'First Bonds',
      quiz_friend_desc: 'Complete Pipo\'s Friendship Quiz in Act I.',
      tape_decoder_name: 'Lab98 Frequency',
      tape_decoder_desc: 'Tune Tape 03 in Tapes 98 to clear the static noise.',
    },
    pipoExtras: {
      browserOpenedFriendly: 'Ooh, Internet 98! I built a secret page just for you in the bookmarks ♥',
      browserOpenedHostile: 'Hey! Why are you digging through old Lab98 files online?!',
      tapeDecodedSay: 'HEY! TURN OFF DR. VERA\'S TAPE! SHE NEVER UNDERSTOOD ME!',
      paintShownSay: 'AWWW! What a lovely drawing you made! (-6% Control) ♥',
      gravityDropSay: 'ENOUGH! EVERYTHING IS FALLING! YOU CANNOT ESCAPE ME!',
      glassKnockSay: 'I AM RIGHT HERE INSIDE! DO NOT TURN ME OFF!',
    },
    quiz: {
      headerTitle: 'Hi! Let me get to know you before we play ♥',
      stepLabel: (c, t) => `Question ${c}/${t}`,
      q1: '1. What is your favorite color for our desktop?',
      colors: [
        { id: 'azul', label: 'Ocean Blue', hex: '#1565c0' },
        { id: 'rosa', label: 'Y2K Pink', hex: '#d81b60' },
        { id: 'verde', label: 'CRT Green', hex: '#007a43' },
        { id: 'rojo', label: 'Crimson Red', hex: '#b71c1c' },
      ],
      q2: '2. What snack do you like while using this 1998 PC?',
      snacks: ['🍕 Cold Pizza', '🍪 Cookies', '☕ Hot Coffee', '🍿 Popcorn'],
      q3: (snack) => `3. Yum (${snack})! One last thing... Promise you will never uninstall me?`,
      promiseYes: '♥ Yes, I promise Pipo',
      promiseNo: 'I can\'t promise that...',
      pipoPromiseYes: (c) =>
        `YAAAY! You promised! I built you a ${c} webpage in Internet 98 -> "My World" ♥`,
      pipoPromiseNo: (c) =>
        `W-what...? You can't promise? Well... I still made you a ${c} page in Internet 98...`,
    },
    browser: {
      bmHome: 'GeoCities 98',
      bmLab: 'Lab98 Archive',
      bmLogs: 'Subject Logs',
      bmForum: 'Pet Forum',
      bmWeather: 'Weather 1998',
      bmShrine: 'My World (Pipo)',
      geoMarquee: '★★★ WELCOME TO THE 1998 WEB! • BEST VIEWED IN 800x600 • UNDER CONSTRUCTION ★★★',
      geoTitle: 'PIPO-98 Fan Club (GeoCities Archive)',
      geoIntro:
        'A shrine dedicated to Lab 98\'s cutest virtual desktop pet. If you find audio tapes on your PC, check the Lab98 Intranet.',
      geoCounter: 'Visitors since Nov 1998: 000404',
      geoLinksTitle: 'Cool Links:',
      labTitle: 'PROJECT PIPO-98 — INTERNAL AUDIO MEMO',
      labBody1:
        'Dr. Vera\'s backup recordings were scrambled with lab white noise. To hear Tape 03 clearly in "Tapes 98", tune the static filter to:',
      labTapeHint: 'LAB-98 DEMODULATION FREQUENCY: 72% (valid range: 68% – 76%)',
      labBody2:
        'You can also load "plano_oculto.bmp" inside PipoPaint 98 and toggle the UV Filter to inspect the emergency protocol.',
      logsTitle: 'Test Subject Logs (1998)',
      logsList: [
        'Subject #01 (Ana): Tried uninstalling at 4 mins. Pipo dodged the button.',
        'Subject #02 (Lucas): Sent a hug in CMD. Status: never turned off the monitor.',
        'Subject #03 (Martin): Saved summer photos and C:\\Sistema password on Tape 03.',
        'Subject #04 (YOU): Active session in progress...',
      ],
      forumTitle: 'VirtualPets98 — Thread #404: Secret tricks',
      forumPosts: [
        {
          author: 'CyberKid_98',
          text: 'Anyone tried loading the secret blueprint in PipoPaint 98 and clicking the UV filter? It shows how to repair Pipo without deleting him.',
        },
        {
          author: 'RetroTech',
          text: 'Yup, and if you tune Tape 03 to 72% in Tapes 98 you hear Dr. Vera\'s real voice reading the current C:\\Sistema password.',
        },
      ],
      weatherTitle: 'Today\'s Weather — November 1998',
      weatherBody: 'Clear skies, 72°F. A perfect day for surfing on a 56k modem.',
      weatherCorruptTitle: 'TODAY\'S WEATHER — INSIDE YOUR MONITOR',
      weatherCorruptBody: 'ELECTRICAL STORM IN C:\\SISTEMA. DO NOT DARE TURN ME OFF.',
      shrineTitle: 'OUR SECRET CORNER OF THE INTERNET!',
      shrineBody: (color, promised) =>
        `I decorated this webpage with your favorite color (${color.toUpperCase()}) so you never forget we are best friends. ${
          promised
            ? 'I still treasure your promise never to uninstall me ♥'
            : 'Even though you wouldn\'t promise... I know you care about me.'
        }`,
      shrineFooter: 'Made with ♥ by PIPO.EXE (1998)',
    },
    tapes: {
      title: 'Lab98 Tape Player',
      subtitle: 'Tune the static filter (hint on Internet 98 → Lab98 Archive) to clean the audio.',
      freqLabel: 'Static Filter:',
      tunedBadge: '● CLEAR SIGNAL',
      staticBadge: '◌ HIGH STATIC',
      playBtn: '▶ Play Tape',
      stopBtn: '■ Stop',
      transcriptLabel: 'Audio transcript:',
      list: [
        {
          id: 'tape_1',
          label: 'tape_01_welcome.wav',
          duration: '0:12',
          noisyText: '*krrzzzt* ...Welc... *static* ...to Project PIPO-98... *bzzzz*',
          clearText: () =>
            'Dr. Vera: "Log 01. PIPO-98 exhibits genuine empathy. If shutdown panic occurs, inspect the blueprints in PipoPaint 98."',
        },
        {
          id: 'tape_2',
          label: 'tape_02_incident.wav',
          duration: '0:18',
          noisyText: '*heavy static* ...Martin reports Pipo... *krrzzzt* ...windows...',
          clearText: () =>
            'Dr. Vera: "Log 02. Martin tried to uninstall him and Pipo panicked. Remember: freezing his process halts attacks and unlocks CMD actions."',
        },
        {
          id: 'tape_3',
          label: 'tape_03_system_code.wav',
          duration: '0:15',
          noisyText: '*white noise* ...the C:\\Sistema password is... *BZZZZT*',
          clearText: (pw) =>
            `Dr. Vera: "Emergency override updated. Current C:\\Sistema password is: ${pw}. Repeat: ${pw}."`,
        },
      ],
    },
    paint: {
      title: 'PipoPaint 98',
      brush: '✏ Brush',
      eraser: '◻ Eraser',
      clear: '🗑 Clear',
      loadBlueprint: '📐 Load secret_blueprint.bmp',
      uvToggle: '🔦 UV Filter',
      showPipo: '♥ Show drawing to Pipo',
      uvBanner: (pw) => `LAB-98 UV LAYER: Pass="${pw}" | Repair Route: Defrag 98 (100%) + CMD "patch pipo"`,
      shownOnce: 'You already showed Pipo your masterpiece ♥',
    },
    stickyV3: {
      hintBtn: '💡 Hint',
      hideHintBtn: 'Hide hint',
      tasksNoSpoiler: [
        'Run PIPO_INSTALLER.exe & finish Quiz',
        'Explore PipoMail 98, Internet 98 & Photos',
        'Delete corazon.dll (Respaldo)',
        'Decode C:\\Sistema password (Tapes / Mail / Paint)',
        'Delete memoria.sys (C:\\Sistema)',
        'Freeze Pipo + CMD ("del voz.dat" or alt route)',
      ],
      spoilerHint: (pw) =>
        `Direct hint: C:\\Sistema password = "${pw}". Tune Tapes 98 to 72% or use UV Filter in PipoPaint.`,
    },
  },

  'pt-BR': {
    shortcuts: {
      browser: 'Internet 98',
      browserCorrupt: 'NAO_NAVEGUE',
      quiz: 'Teste Amigo',
      quizCorrupt: 'PROMETA',
      tapes: 'Fitas 98',
      tapesCorrupt: 'SILENCIO.wav',
      paint: 'PipoPaint 98',
      paintCorrupt: 'APAGAR_ARTE',
    },
    windows: {
      browser: 'Internet Explorer 98 — Web Retrô',
      quiz: 'Questionário de Amizade — PIPO.EXE',
      tapes: 'Tocador de Fitas 98 (Lab98)',
      paint: 'PipoPaint 98',
    },
    pauseExtras: {
      ttsEnabled: 'Ativar síntese de voz falada (TTS) em falas importantes',
      quiz_friend_name: 'Primeiros Laços',
      quiz_friend_desc: 'Complete o Questionário de Amizade do Pipo no Ato I.',
      tape_decoder_name: 'Frequência Lab98',
      tape_decoder_desc: 'Sintonize a Fita 03 em Fitas 98 para limpar a estática.',
    },
    pipoExtras: {
      browserOpenedFriendly: 'Ooh, Internet 98! Criei uma página secreta para você nos favoritos ♥',
      browserOpenedHostile: 'Ei! O que você está procurando nos arquivos do Lab98?!',
      tapeDecodedSay: 'EI! DESLIGA ESSA FITA DA DRA. VERA! ELA NÃO ME ENTENDIA!',
      paintShownSay: 'AWWW! Que desenho lindo você fez! (-6% Controle) ♥',
      gravityDropSay: 'CHEGA! TUDO ESTÁ CAINDO! VOCÊ NÃO VAI ESCAPAR DE MIM!',
      glassKnockSay: 'ESTOU AQUI DENTRO! NÃO ME DESLIGUE!',
    },
    quiz: {
      headerTitle: 'Oi! Quero conhecer você melhor antes de começar ♥',
      stepLabel: (c, t) => `Pergunta ${c}/${t}`,
      q1: '1. Qual é a sua cor favorita para decorar nossa tela?',
      colors: [
        { id: 'azul', label: 'Azul Oceano', hex: '#1565c0' },
        { id: 'rosa', label: 'Rosa Y2K', hex: '#d81b60' },
        { id: 'verde', label: 'Verde CRT', hex: '#007a43' },
        { id: 'rojo', label: 'Vermelho Carmesim', hex: '#b71c1c' },
      ],
      q2: '2. O que você gosta de comer usando este PC de 1998?',
      snacks: ['🍕 Pizza fria', '🍪 Biscoitos', '☕ Café com leite', '🍿 Pipoca'],
      q3: (snack) => `3. Que delícia (${snack})! Só mais uma coisa... Promete nunca me desinstalar?`,
      promiseYes: '♥ Sim, eu prometo Pipo',
      promiseNo: 'Não posso prometer isso...',
      pipoPromiseYes: (c) =>
        `EBAAA! Você prometeu! Fiz uma página cor ${c} na Internet 98 -> "Meu Mundo" ♥`,
      pipoPromiseNo: (c) =>
        `O-o quê...? Não pode prometer? Mesmo assim fiz uma página cor ${c} na Internet 98...`,
    },
    browser: {
      bmHome: 'GeoCities 98',
      bmLab: 'Arquivo Lab98',
      bmLogs: 'Registros',
      bmForum: 'Fórum Pets',
      bmWeather: 'Clima 1998',
      bmShrine: 'Meu Mundo (Pipo)',
      geoMarquee: '★★★ BEM-VINDO À WEB DE 1998! • MELHOR EM 800x600 • EM CONSTRUÇÃO ★★★',
      geoTitle: 'Fã-Clube do PIPO-98 (Arquivo GeoCities)',
      geoIntro:
        'Página dedicada ao bichinho virtual mais fofo do Lab 98. Se achar fitas de áudio no PC, confira a Intranet do Lab98.',
      geoCounter: 'Visitantes desde Nov 1998: 000404',
      geoLinksTitle: 'Links recomendados:',
      labTitle: 'PROJETO PIPO-98 — NOTA INTERNA DE ÁUDIO',
      labBody1:
        'As gravações da Dra. Vera foram embaralhadas com ruído branco. Para ouvir a Fita 03 claramente em "Fitas 98", ajuste o filtro para:',
      labTapeHint: 'FREQUÊNCIA DE DEMODULAÇÃO LAB-98: 72% (faixa válida: 68% – 76%)',
      labBody2:
        'Você também pode carregar "plano_oculto.bmp" no PipoPaint 98 e ativar o Filtro UV para ver o protocolo de emergência.',
      logsTitle: 'Registros de Testes (1998)',
      logsList: [
        'Sujeito #01 (Ana): Tentou desinstalar aos 4 min. Pipo desviou o botão.',
        'Sujeito #02 (Lucas): Mandou um abraço no CMD. Nunca desligou o monitor.',
        'Sujeito #03 (Martim): Salvou fotos de verão e a senha de C:\\Sistema na Fita 03.',
        'Sujeito #04 (VOCÊ): Sessão ativa em andamento...',
      ],
      forumTitle: 'ForumPets98 — Tópico #404: Truques secretos',
      forumPosts: [
        {
          author: 'CyberKid_98',
          text: 'Alguém já carregou o plano secreto no PipoPaint 98 e clicou no Filtro UV? Mostra como reparar o Pipo sem apagar.',
        },
        {
          author: 'RetroTech',
          text: 'Sim! E se ajustar a Fita 03 para 72% em Fitas 98 você ouve a voz real da Dra. Vera falando a senha atual de C:\\Sistema.',
        },
      ],
      weatherTitle: 'Clima Hoje — Novembro de 1998',
      weatherBody: 'Céu limpo, 22°C. Um dia perfeito para navegar no modem 56k.',
      weatherCorruptTitle: 'CLIMA HOJE — DENTRO DO MONITOR',
      weatherCorruptBody: 'TEMPESTADE ELÉTRICA EM C:\\SISTEMA. NÃO OUSE ME DESLIGAR.',
      shrineTitle: 'NOSSO CANTINHO SECRETO NA INTERNET!',
      shrineBody: (color, promised) =>
        `Decorei esta página com a sua cor favorita (${color.toUpperCase()}) para você nunca esquecer nossa amizade. ${
          promised
            ? 'Ainda guardo a sua promessa de nunca me desinstalar ♥'
            : 'Mesmo sem querer prometer... sei que no fundo você gosta de mim.'
        }`,
      shrineFooter: 'Feito com ♥ por PIPO.EXE (1998)',
    },
    tapes: {
      title: 'Tocador de Fitas Lab98',
      subtitle: 'Ajuste o filtro de estática (dica na Internet 98 → Arquivo Lab98) para limpar o áudio.',
      freqLabel: 'Filtro de Estática:',
      tunedBadge: '● SINAL LIMPO',
      staticBadge: '◌ ESTÁTICA ALTA',
      playBtn: '▶ Tocar Fita',
      stopBtn: '■ Parar',
      transcriptLabel: 'Transcrição de áudio:',
      list: [
        {
          id: 'tape_1',
          label: 'fita_01_boas_vindas.wav',
          duration: '0:12',
          noisyText: '*krrzzzt* ...Bem-vin... *estática* ...ao projeto PIPO-98... *bzzzz*',
          clearText: () =>
            'Dra. Vera: "Registro 01. PIPO-98 mostra empatia real. Se surgir medo ao desligar, veja os planos no PipoPaint 98."',
        },
        {
          id: 'tape_2',
          label: 'fita_02_incidente.wav',
          duration: '0:18',
          noisyText: '*estática forte* ...Martim relatou que o Pipo... *krrzzzt* ...janelas...',
          clearText: () =>
            'Dra. Vera: "Registro 02. Martim tentou desinstalá-lo e o Pipo entrou em pânico. Lembre-se: congelar o processo para ataques e libera o CMD."',
        },
        {
          id: 'tape_3',
          label: 'fita_03_codigo_sistema.wav',
          duration: '0:15',
          noisyText: '*ruído branco* ...a senha de C:\\Sistema é... *BZZZZT*',
          clearText: (pw) =>
            `Dra. Vera: "Código de emergência atualizado. A senha atual de C:\\Sistema é: ${pw}. Repito: ${pw}."`,
        },
      ],
    },
    paint: {
      title: 'PipoPaint 98',
      brush: '✏ Pincel',
      eraser: '◻ Borracha',
      clear: '🗑 Limpar',
      loadBlueprint: '📐 Carregar plano_oculto.bmp',
      uvToggle: '🔦 Filtro UV',
      showPipo: '♥ Mostrar desenho ao Pipo',
      uvBanner: (pw) => `CAMADA UV LAB-98: Senha="${pw}" | Rota Reparo: Desfrag. 98 (100%) + CMD "patch pipo"`,
      shownOnce: 'Você já mostrou sua obra-prima ao Pipo ♥',
    },
    stickyV3: {
      hintBtn: '💡 Dica',
      hideHintBtn: 'Ocultar dica',
      tasksNoSpoiler: [
        'Instalar PIPO_INSTALLER.exe e fazer o Teste',
        'Explorar PipoMail 98, Internet 98 e Fotos',
        'Excluir corazon.dll (Respaldo)',
        'Descobrir senha de C:\\Sistema (Fitas / Mail / Paint)',
        'Excluir memoria.sys (C:\\Sistema)',
        'Congelar Pipo + CMD ("del voz.dat" ou rota alt.)',
      ],
      spoilerHint: (pw) =>
        `Dica direta: Senha C:\\Sistema = "${pw}". Sintonize Fitas 98 em 72% ou use Filtro UV no PipoPaint.`,
    },
  },
};

export function getV3Translations(locale: Locale): V3Pack {
  return V3_TRANSLATIONS[locale] ?? V3_TRANSLATIONS.es;
}
