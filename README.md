## React Todo App

A feature-rich, responsive Todo application built with React and Parcel bundler. Organize your tasks efficiently with this modern, intuitive todo app.

## Features

- ✅ Add Tasks - Quick input with enter key or add button
- ❌ Delete Tasks - Remove tasks permanently with confirmation
- ✏️ Edit Tasks - Inline editing for quick updates
- ☑️ Mark Complete/Incomplete - Toggle task status with checkboxes
- 🗂️ Filter Tasks - View All, Active, or Completed tasks
- 📊 Task Statistics - See counts of total, active, and completed tasks
- 🧹 Clear Completed - Remove all completed tasks at once
- 💾 Local Storage - Tasks persist between browser sessions
- 📱 Responsive Design - Works perfectly on desktop and mobile

## Installation

Install my-project with npm

- Clone or download the project files
- Navigate to the project directory:
  `cd todo-app`
- Install dependencies:
  `npm install`

## Usage

### Development

- Start the development server:
  `bash`
  `npm start`
- The app will open at http://localhost:1234

### Production Build

- Create an optimized production build:
  `npm run build`
- The built files will be in the dist directory.

### Clean Build

- Remove cache and build files:
  `npm run clean`

## Project Structure

todo-app/
├── src/
│ ├── components/
│ │ ├── Header.jsx # App header component
│ │ ├── TodoForm.jsx # Form for adding new tasks
│ │ ├── TodoItem.jsx # Individual todo item component
│ │ ├── TodoList.jsx # List of todos with filtering
│ │ └── FilterButtons.jsx # Filter controls
│ ├── hooks/
│ │ └── useLocalStorage.js # Custom hook for localStorage
│ ├── App.jsx # Main application component
│ ├── App.css # Application styles
│ └── index.js # Application entry point
├── index.html # HTML template
├── package.json # Dependencies and scripts
└── README.md # This file

## Tech Stack

**_React 18_** - UI library with hooks
**_Parcel_** - Zero-configuration bundler
**_CSS3_** - Modern styling with Flexbox
**_Local Storage API_** - Client-side data

## Contributing

- Contributions are always welcome!
- Fork the project
- Create your feature branch (git checkout -b feature/amazing-feature)
- Commit your changes (git commit -m 'Add some amazing feature')
- Push to the branch (git push origin feature/amazing-feature)
- Open a Pull Request

## Customization

- Styling
  Modify src/App.css to customize the appearance. The app uses CSS variables for easy theming.
- Adding Features
  The component-based architecture makes it easy to extend functionality:

1. Add new components to the src/components/ directory
2. Create custom hooks in the src/hooks/ directory
3. Modify the main App.jsx to incorporate new features

## License

- This project is open source and available under the MIT License.
