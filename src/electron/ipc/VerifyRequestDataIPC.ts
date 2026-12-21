import { ipcMain } from "electron";
import { VehicleRequestSchema } from "../../schemas/VehicleRequestSchema";

export const verifyRequestDataIPC = () => {
  ipcMain.handle("verifyRequestDataIPC", async (_, body) => {
    return VehicleRequestSchema.safeParse(body);
  });
};
