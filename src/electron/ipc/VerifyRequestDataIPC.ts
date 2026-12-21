import { ipcMain } from "electron";
import { VehicleRequestSchema } from "../../schemas/VehicleRequestSchema";
import { AppError } from "../../core/errors/AppError";

export const verifyRequestDataIPC = () => {
  ipcMain.handle("verifyRequestDataIPC", async (_, body) => {
    try {
      return VehicleRequestSchema.safeParse(body);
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
