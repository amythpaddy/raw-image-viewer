# Image Viewer

An Electron application for viewing images.

## Installation

### Prerequisites

For handling raw image formats (`.arw`, `.cr2`, `.cr3`, etc.), this application requires `darktable-cli` to be installed and accessible in your system's PATH. You can download and install darktable from [its official website](https://www.darktable.org/).

### Setup

To get started with this project, clone the repository and install the dependencies.

```bash
git clone <repository-url>
cd image-viewer
npm install
```

## Usage

To start the application, run the following command:

```bash
npm start
```

## Building the Application

You can create a distributable package for your operating system using the following command:

```bash
npm run make
```

This will generate the application in the `out` directory.

## Dependencies

- [electron-squirrel-startup](https://www.npmjs.com/package/electron-squirrel-startup): Handles Squirrel.Windows startup events.
- [sharp](https://www.npmjs.com/package/sharp): High performance Node.js image processing.

## Dev Dependencies

- [@electron-forge/cli](https://www.npmjs.com/package/@electron-forge/cli): A complete tool for creating, publishing, and installing modern Electron applications.
- [@electron-forge/maker-deb](https://www.npmjs.com/package/@electron-forge/maker-deb): Create a `.deb` package for Debian-based Linux distributions.
- [@electron-forge/maker-rpm](https://www.npmjs.com/package/@electron-forge/maker-rpm): Create an `.rpm` package for Red Hat-based Linux distributions.
- [@electron-forge/maker-squirrel](https://www.npmjs.com/package/@electron-forge/maker-squirrel): Create a Squirrel.Windows installer.
- [@electron-forge/maker-zip](https://www.npmjs.com/package/@electron-forge/maker-zip): Create a `.zip` archive.
- [@electron-forge/plugin-auto-unpack-natives](https://www.npmjs.com/package/@electron-forge/plugin-auto-unpack-natives): A plugin for Electron Forge that automatically unpacks native node modules.
- [@electron-forge/plugin-fuses](https://www.npmjs.com/package/@electron-forge/plugin-fuses): A plugin for Electron Forge that allows you to configure Electron Fuses.
- [@electron/fuses](https://www.npmjs.com/package/@electron/fuses): A module for reading and writing Electron Fuses.
- [electron](https://www.npmjs.com/package/electron): Build cross-platform desktop apps with JavaScript, HTML, and CSS.
- [electron-reloader](https://www.npmjs.com/package/electron-reloader): A simple auto-reloading for Electron apps.

## License

This project is licensed under the MIT License.
