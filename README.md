# React To-Do App

![React](https://img.shields.io/badge/React-19.1.1-blue) ![Vite](https://img.shields.io/badge/Vite-7.1.2-purple) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.12-teal) ![Lucide React](https://img.shields.io/badge/Lucide_React-0.540.0-orange)

Una aplicación de lista de tareas moderna y elegante construida con React y Vite. Esta aplicación te permite gestionar tus tareas diarias de manera eficiente.

## ✨ Características

- ✅ Agregar nuevas tareas
- ✅ Marcar tareas como completadas
- ✅ Eliminar tareas
- ✅ Estadísticas de tareas (total, completadas, pendientes)
- ✅ Interfaz de usuario moderna y responsiva
- ✅ Diseño minimalista con TailwindCSS

## 🚀 Tecnologías utilizadas

- **React 19**: Biblioteca de JavaScript para construir interfaces de usuario
- **Vite**: Herramienta de compilación que proporciona un entorno de desarrollo más rápido
- **TailwindCSS**: Framework CSS utilitario para diseño rápido y responsivo
- **Lucide React**: Biblioteca de iconos SVG para React

## 📋 Requisitos previos

- Node.js (versión 18 o superior)
- npm o yarn

## 🛠️ Instalación

1. Clona este repositorio
   ```bash
   git clone <url-del-repositorio>
   cd 07-to-do-app
   ```

2. Instala las dependencias
   ```bash
   npm install
   # o
   yarn install
   ```

3. Inicia el servidor de desarrollo
   ```bash
   npm run dev
   # o
   yarn dev
   ```

## 🏗️ Estructura del proyecto

```
src/
├── App.jsx          # Componente principal
├── App.css          # Estilos del componente principal
├── main.jsx         # Punto de entrada de la aplicación
├── index.css        # Estilos globales
├── components/      # Componentes reutilizables
│   ├── ToDoInput.jsx   # Componente para agregar nuevas tareas
│   ├── ToDoItem.jsx    # Componente para mostrar una tarea individual
│   ├── ToDoList.jsx    # Componente para mostrar la lista de tareas
│   └── ToDoStats.jsx   # Componente para mostrar estadísticas de tareas
└── assets/         # Recursos estáticos
```

## 🔧 Scripts disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run lint`: Ejecuta el linter para verificar el código
- `npm run preview`: Previsualiza la versión de producción localmente

## 📝 Funcionalidades

### Agregar una tarea
Escribe el nombre de la tarea en el campo de entrada y haz clic en el botón "Add" o presiona Enter.

### Marcar una tarea como completada
Haz clic en el círculo junto a la tarea para marcarla como completada o pendiente.

### Eliminar una tarea
Haz clic en el icono de papelera junto a la tarea para eliminarla permanentemente.

### Ver estadísticas
En la parte superior de la lista se muestran estadísticas sobre el total de tareas, completadas y pendientes.

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor, siéntete libre de abrir un issue o enviar un pull request.
