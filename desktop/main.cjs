// Desktop shell (Electron): serves the built app from dist/ and opens it in a window with
// Web MIDI, so a computer needs neither Node, nor Chrome, nor a local server.
const { app, BrowserWindow, Menu, net, protocol, session, shell } = require("electron");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const root = path.join(__dirname, "..", "dist");
// Web MIDI needs a secure context; a privileged scheme also keeps one stable origin for localStorage.
protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

const MIDI_PERMISSIONS = new Set(["midi", "midiSysex"]);

function serveDist() {
  protocol.handle("app", (request) => {
    const pathname = decodeURIComponent(new URL(request.url).pathname);
    const file = path.join(root, pathname === "/" ? "index.html" : pathname);
    if (!file.startsWith(root + path.sep)) return new Response("Not found", { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
}

// ---- Application menu in the editor's language (English or German) -----------------------------
const REPO = "https://github.com/ChrisThomas67/gsystem-editor-de";
const MENU_TEXT = {
  en: {
    about: "About G-System Editor", services: "Services", hide: "Hide G-System Editor", hideOthers: "Hide Others",
    unhide: "Show All", quit: "Quit G-System Editor", file: "File", close: "Close Window", exit: "Exit",
    edit: "Edit", undo: "Undo", redo: "Redo", cut: "Cut", copy: "Copy", paste: "Paste", selectAll: "Select All",
    view: "View", reload: "Reload", resetZoom: "Actual Size", zoomIn: "Zoom In", zoomOut: "Zoom Out",
    fullscreen: "Toggle Full Screen", devtools: "Developer Tools", window: "Window", minimize: "Minimize",
    zoom: "Zoom", front: "Bring All to Front", help: "Help", manual: "Manual", project: "Project on GitHub",
    manualPath: "docs/MANUAL.md",
  },
  de: {
    about: "Über G-System Editor", services: "Dienste", hide: "G-System Editor ausblenden", hideOthers: "Andere ausblenden",
    unhide: "Alle einblenden", quit: "G-System Editor beenden", file: "Datei", close: "Fenster schließen", exit: "Beenden",
    edit: "Bearbeiten", undo: "Widerrufen", redo: "Wiederholen", cut: "Ausschneiden", copy: "Kopieren", paste: "Einsetzen",
    selectAll: "Alles auswählen", view: "Darstellung", reload: "Neu laden", resetZoom: "Originalgröße",
    zoomIn: "Vergrößern", zoomOut: "Verkleinern", fullscreen: "Vollbild ein/aus", devtools: "Entwicklerwerkzeuge",
    window: "Fenster", minimize: "Im Dock ablegen", zoom: "Zoomen", front: "Alle nach vorne bringen", help: "Hilfe",
    manual: "Anleitung", project: "Projekt auf GitHub", manualPath: "docs/ANLEITUNG.md",
  },
};

function buildMenu(lang) {
  const t = MENU_TEXT[lang] ?? MENU_TEXT.en;
  const mac = process.platform === "darwin";
  const template = [
    ...(mac ? [{
      label: app.name,
      submenu: [
        { role: "about", label: t.about }, { type: "separator" },
        { role: "services", label: t.services }, { type: "separator" },
        { role: "hide", label: t.hide }, { role: "hideOthers", label: t.hideOthers }, { role: "unhide", label: t.unhide },
        { type: "separator" }, { role: "quit", label: t.quit },
      ],
    }] : [{ label: t.file, submenu: [{ role: "close", label: t.close }, { role: "quit", label: t.exit }] }]),
    {
      label: t.edit,
      submenu: [
        { role: "undo", label: t.undo }, { role: "redo", label: t.redo }, { type: "separator" },
        { role: "cut", label: t.cut }, { role: "copy", label: t.copy }, { role: "paste", label: t.paste },
        { role: "selectAll", label: t.selectAll },
      ],
    },
    {
      label: t.view,
      submenu: [
        { role: "reload", label: t.reload }, { role: "toggleDevTools", label: t.devtools }, { type: "separator" },
        { role: "resetZoom", label: t.resetZoom }, { role: "zoomIn", label: t.zoomIn }, { role: "zoomOut", label: t.zoomOut },
        { type: "separator" }, { role: "togglefullscreen", label: t.fullscreen },
      ],
    },
    ...(mac ? [{
      label: t.window,
      submenu: [{ role: "minimize", label: t.minimize }, { role: "zoom", label: t.zoom }, { type: "separator" },
        { role: "front", label: t.front }],
    }] : []),
    {
      role: "help",
      label: t.help,
      submenu: [
        { label: t.manual, click: () => void shell.openExternal(`${REPO}/blob/main/${t.manualPath}`) },
        { label: t.project, click: () => void shell.openExternal(REPO) },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

/** The language the editor chose (stored by the page), else the system's. */
async function editorLang(win) {
  try {
    const saved = await win.webContents.executeJavaScript('localStorage.getItem("gsystem-editor.lang")', true);
    if (saved === "de" || saved === "en") return saved;
  } catch {
    // Page not ready: fall back to the system language.
  }
  const system = (app.getPreferredSystemLanguages()[0] ?? app.getLocale() ?? "en").toLowerCase();
  return system.startsWith("de") ? "de" : "en";
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1920,
    height: 1080,
    minWidth: 640,
    minHeight: 360,
    backgroundColor: "#26272a",
    autoHideMenuBar: true,
    // A normal, maximised window instead of full screen; full screen with the green button or Ctrl+Cmd+F.
    show: false,
    fullscreenable: true,
    title: "G-System Editor",
  });
  // Links leave the app for the default browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: "deny" };
  });
  win.once("ready-to-show", () => { win.maximize(); win.show(); });
  // The page reloads when its language changes: the menu follows each time.
  win.webContents.on("did-finish-load", () => void editorLang(win).then(buildMenu));
  void win.loadURL("app://gsystem/index.html");
}

app.whenReady().then(() => {
  serveDist();
  buildMenu((app.getPreferredSystemLanguages()[0] ?? "en").toLowerCase().startsWith("de") ? "de" : "en");
  session.defaultSession.setPermissionRequestHandler((_contents, permission, callback) =>
    callback(MIDI_PERMISSIONS.has(permission)));
  session.defaultSession.setPermissionCheckHandler((_contents, permission) => MIDI_PERMISSIONS.has(permission));
  createWindow();
});

app.on("window-all-closed", () => app.quit());
