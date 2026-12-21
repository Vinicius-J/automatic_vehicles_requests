import { ipcMain } from "electron";
import { makeCreateVehicleRequestUseCase } from "../../automation/factories/makeCreateVehicleRequestUseCase";
import { AppError } from "../../core/errors/AppError";

export const vehicleRequestIPC = () =>
  ipcMain.handle("vehicleRequestIPC", async (_, verifiedData) => {
    try {
      const vehicleRequestUseCase = makeCreateVehicleRequestUseCase();
      const requestResult = await vehicleRequestUseCase.execute(verifiedData);
      return {
        isSuccessful: true,
        message: "Solicitações enviadas com sucesso",
        result: requestResult,
      };
    } catch (err) {
      if (err instanceof AppError || err instanceof Error) {
        return {
          isSuccessful: false,
          message: err.message,
          result: null,
        };
      }
      return {
        isSuccessful: false,
        message: "Erro interno",
        result: null,
      };
    }
  });
