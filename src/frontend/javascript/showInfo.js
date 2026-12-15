function showInfo() {
  document.querySelector("#info").textContent =
    `This app is using Chrome (v${window.versions.chrome()}), Node.js (v${window.versions.node()}), and Electron (v${window.versions.electron()})`;
}

export default showInfo();
