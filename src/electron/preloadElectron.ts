import { VehicleRequestDTO } from "../core/dto/VehicleRequestDTO";

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("versions", {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
});

contextBridge.exposeInMainWorld("backend", {
  verifyRequestData: (body: VehicleRequestDTO) => {
    return ipcRenderer.invoke("verifyRequestDataIPC", body);
  },

  createVehicleRequestPreview: (verifiedData: VehicleRequestDTO) => {
    return ipcRenderer.invoke("createVehicleRequestPreviewIPC", verifiedData);
  },

  startVehicleRequest: (verifiedData: VehicleRequestDTO) => {
    return ipcRenderer.invoke("vehicleRequestIPC", verifiedData);
  },
});
