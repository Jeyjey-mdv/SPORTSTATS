# Digital Academy – Equipo 06 (2.º DAW 2026/27)

Aplicación web full stack con catálogo de cursos, buscador y formulario.
Frontend: HTML5, CSS3 y JavaScript. Backend: Python + FastAPI.

## Cómo ejecutarlo (VS Code)
1. Abrir la carpeta del proyecto en VS Code.
2. Abrir un terminal (Ctrl + ñ) y, opcionalmente, crear un entorno virtual:
   `python -m venv venv` y activarlo (`venv\Scripts\activate` en Windows, `source venv/bin/activate` en Linux/Mac).
3. Instalar dependencias: `pip install -r requirements.txt`
4. Arrancar el servidor: `uvicorn main:app --port 8001 --reload`
5. Abrir http://localhost:8001

## Rutas
| Método | Ruta | Función |
|---|---|---|
| GET | / | Página principal |
| GET | /styles.css | Estilos |
| GET | /script.js | JavaScript |
| GET | /cursos | Catálogo en JSON |
