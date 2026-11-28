# PIPO.EXE — *Por favor, no me desinstales* (v2.0.0)

Juego web indie experimental de comedia negra y thriller psicológico de escritorio retro (Fake OS estilo Windows 98), desarrollado en **React + TypeScript + Vite** y empaquetado para **itch.io (HTML5)** y ejecutable directo **Windows (`PIPO.EXE`)**.

## Cómo jugar (Ejecutable Directo)
Haz doble clic en **`PIPO.EXE`** en la raíz de la carpeta para abrir el juego directamente en su propia ventana con su ícono personalizado (conservando tus finales, logros, idioma y personalización).

### Novedades de la Edición Extendida (v2.0.0)
- **6 Finales Distintos:** Desinstalación Limpia, Pantallazo Azul (BSOD), Mejores Amigos (`abrazo.txt`), Transferencia a Disquete `A:\`, Formateo Total (`format c:`) y **Final Verdadero (`LAB-98`)**.
- **6 Apps Nuevas:** `PipoMail 98`, `PipoChat 56k` (con módem sintetizado), `Buscaminas 98`, `Desfragmentador 98`, `Visor de Imágenes 98` (con fotos reales de 1998 e inversión de colores) y `Personalizar` (6 fondos + 4 temas del SO).
- **New Game+ y Memoria de Pipo:** Pipo recuerda tu último final y cambia la contraseña de `C:\Sistema` en cada nueva vuelta.
- **Modos, Logros y Easter Eggs:** Modo Pesadilla, Cronómetro Speedrun con rangos (`S`/`A`/`B`/`C`), 8 Logros de escritorio, Código Konami (`↑↑↓↓←→←→BA`), Bug del Año 2000 (5 clics al reloj) y comandos ocultos en CMD (`matrix`, `coffee`, `pipo dance`, `flip`).
- **Idiomas en vivo:** Español, English y Português (BR).

## Desarrollo y Exportación
```bash
npm install
npm run dev       # Servidor local de desarrollo
npm run build     # Genera dist/ listo para itch.io (con base: './')
npm run build:exe # Recompila dist/, pipo-exe-itchio.zip y PIPO.EXE
```

Para subir a **itch.io**, sube `pipo-exe-itchio.zip` como proyecto **HTML** con *"This file will be played in the browser"* activado.
