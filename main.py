# main.py - Backend de Digital Academy (Equipo 06)
# Ejecutar con: uvicorn main:app --port 8001 --reload
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse

app = FastAPI(title="Digital Academy")

# Carpeta donde estan index.html, styles.css y script.js
BASE_DIR = Path(__file__).resolve().parent

# Los seis cursos en una lista de diccionarios
cursos = [
    {"id": 1, "nombre": "Python básico", "descripcion": "Introducción a la programación", "precio": 80, "icono": "🐍"},
    {"id": 2, "nombre": "Diseño web", "descripcion": "Fundamentos de HTML y CSS", "precio": 90, "icono": "🎨"},
    {"id": 3, "nombre": "JavaScript", "descripcion": "Programación en entorno cliente", "precio": 110, "icono": "⚡"},
    {"id": 4, "nombre": "Ciberseguridad", "descripcion": "Fundamentos de seguridad informática", "precio": 120, "icono": "🔒"},
    {"id": 5, "nombre": "Cloud Computing", "descripcion": "Introducción a servicios en la nube", "precio": 100, "icono": "☁️"},
    {"id": 6, "nombre": "Bases de datos", "descripcion": "Fundamentos de SQL", "precio": 95, "icono": "🗄️"},
]


@app.get("/")
def inicio():
    """Muestra la pagina principal."""
    return FileResponse(BASE_DIR / "index.html", media_type="text/html")


@app.get("/styles.css")
def estilos():
    """Devuelve la hoja de estilos."""
    return FileResponse(BASE_DIR / "styles.css", media_type="text/css")


@app.get("/script.js")
def javascript():
    """Devuelve el JavaScript del cliente."""
    return FileResponse(BASE_DIR / "script.js", media_type="application/javascript")


@app.get("/cursos")
def listar_cursos():
    """Devuelve el catalogo completo en formato JSON."""
    return cursos


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8001, reload=True)
