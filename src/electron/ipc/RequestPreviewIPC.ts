import { ipcMain } from "electron";
import { AppError } from "../../core/errors/AppError";
import { makeCreateVehicleRequestPreview } from "../../automation/factories/makeCreateVehicleRequestPreview";

export const createVehicleRequestPreviewIPC = () => {
  ipcMain.handle("createVehicleRequestPreviewIPC", async (_, verifiedData) => {
    try {
      const service = makeCreateVehicleRequestPreview();
      return await service.execute(verifiedData);
    } catch (err) {
      if (err instanceof AppError || err instanceof Error) {
        return {
          isSuccessful: false,
          message: err.message,
        };
      }
      return {
        isSuccessful: false,
        message: "Erro interno: " + err,
      };
    }
  });
};
