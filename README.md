# PIPO.EXE — *Por favor, no me desinstales* (v3.0.0)

Juego web indie de comedia negra y thriller psicológico de escritorio retro (Fake OS estilo Windows 98), desarrollado en **React + TypeScript + Vite** y empaquetado para **itch.io (HTML5)** y ejecutable directo **Windows (`PIPO.EXE`)**.

## Cómo jugar (Ejecutable Directo)
Haz doble clic en **`PIPO.EXE`** en la raíz de la carpeta para abrir el juego directamente en su propia ventana con su ícono personalizado (conservando tus finales, logros, idioma, historial de Quiz y personalización).

### Novedades de v3.0.0
- **Narrativa en 3 Actos:** Comienza con el **Cuestionario de Amistad** en el Acto I, explora la web retro en **Internet Explorer 98** (6 sitios) durante el Acto II, y sobrevive al Acto III con ataques de **gravedad en ventanas** y **golpes al cristal del monitor**.
- **Audio Comercial Procedural:** Banda sonora adaptativa de 3 stems ([MusicEngine.ts](src/game/MusicEngine.ts)), síntesis de voz hablada multi-idioma ([VoiceEngine.ts](src/game/VoiceEngine.ts)) y foley de hardware de 1998 (encendido CRT, teclado mecánico, disco duro).
- **Dirección de Arte & Cinemáticas:** Viñeta CRT, haz de encendido, animación *squash & stretch* de Pipo según su velocidad y cinemáticas SVG animadas para los **6 finales**.
- **Puzles Interconectados:** Reproductor **Cintas 98** con sintonizador de estática (72%), **PipoPaint 98** con lienzo dibujable y **Filtro UV**, fotos reales de 1998, 10 logros y notas sin spoilers directos.
- **Idiomas en vivo:** Español, English y Português (BR).

## Desarrollo y Exportación
```bash
npm install
npm run dev       # Servidor local de desarrollo
npm run build     # Genera dist/ listo para itch.io (con base: './')
npm run build:exe # Recompila dist/, pipo-exe-itchio.zip y PIPO.EXE
```

Para subir a **itch.io**, sube `pipo-exe-itchio.zip` como proyecto **HTML** con *"This file will be played in the browser"* activado.
