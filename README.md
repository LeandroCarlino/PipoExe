# PIPO.EXE — *Por favor, no me desinstales*

Juego web indie experimental de comedia negra y thriller psicológico de escritorio retro (Fake OS estilo Windows 98), desarrollado en **React + TypeScript + Vite** y listo para exportar a **itch.io (HTML5)**.

## Cómo jugar (Ejecutable Directo)
Haz doble clic en **`PIPO.EXE`** en la raíz de la carpeta para abrir el juego directamente en su propia ventana con su ícono personalizado (también conserva tus finales desbloqueados y opciones).

1. Haz doble clic en **`PIPO_INSTALLER.exe`** en el escritorio del juego para instalar a Pipo.
2. Explora `LEEME.txt`, **Mis Documentos**, el **Administrador de Tareas** y la **Consola CMD**.
3. Para desinstalar a Pipo antes de que su barra de **Control del Sistema** llegue al **100%**, elimina sus **3 archivos núcleo**:
   - `corazon.dll` (`C:\Mis Documentos\Respaldo`)
   - `memoria.sys` (`C:\Sistema`, protegida por contraseña)
   - `voz.dat` (`C:\Sistema`, requiere congelar a Pipo en el Administrador de Tareas y ejecutar `del voz.dat` en CMD)
4. Arrastra los archivos falsos (clones) que Pipo crea a la **Papelera** (o haz clic derecho → *Enviar a la Papelera*) para reducir su control.
5. Usa el menú **Inicio** (o `Esc`) para pausar, ajustar volúmenes de SFX/Voces, desactivar efectos de glitch/parpadeo y ver tus **Finales Desbloqueados (X/3)**.

## Desarrollo y Exportación a itch.io
```bash
npm install
npm run dev       # Servidor local de desarrollo
npm run build     # Genera dist/ listo para itch.io (con base: './')
npm run build:exe # Recompila dist/, pipo-exe-itchio.zip y PIPO.EXE
```

Para subir a **itch.io**:
- Comprime el **contenido** de `dist/` (`index.html` y `assets/`) en un `.zip` (ya incluido como `pipo-exe-itchio.zip` al compilar).
- En itch.io elige tipo **HTML**, marca *"This file will be played in the browser"* y configura el viewport (recomendado `1280x720` o *Fullscreen button* activado).
