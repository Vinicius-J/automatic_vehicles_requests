import { VerifiedData } from "../core/interfaces/VerifyDataProtocol";
import {
  PreviewResponse,
  PreviewSummary,
  PreviewRequest,
} from "../core/interfaces/PreviewProtocol";
import { calculateTotalRequests } from "../automation/utils/calculateTotalRequests";
import { VehicleRequestRepository } from "../core/repositories/VehicleRequestRepository";
import { SaramsNotFound } from "../core/errors/repositoryErrors/SaramsNotFound";
import { getNextRequestDate } from "../automation/utils/getNextRequestDate";
import { AppError } from "../core/errors/AppError";
import { getNextItnOrder } from "../automation/utils/getNextItnOrder";

export class CreateVehicleRequestPreview {
  constructor(private repository: VehicleRequestRepository) {}

  async execute(verifiedData: VerifiedData): Promise<PreviewResponse> {
    try {
      const sarams = await this.repository.findSarams();
      if (!sarams?.length) throw new SaramsNotFound();

      const totalRequests = calculateTotalRequests(
        verifiedData.startDay,
        verifiedData.lastDay,
      );
      const summary: PreviewSummary = {
        totalRequests,
        totalDays: totalRequests,
        totalDrivers: sarams.length,
      };

      const requests: PreviewRequest[] = [];

      const driverSaram = getNextItnOrder(sarams);

      for (let i = 1; i <= totalRequests; i++) {
        const date = getNextRequestDate(verifiedData.startDay, i);
        let requestData: PreviewRequest = {
          sequence: i,
          date,
          driver: driverSaram(),
        };
        requests.push(requestData);
      }

      const result = {
        isSuccessful: true,
        message: "Pré-vizualização criada com sucesso",
        data: {
          summary,
          requests,
        },
      };

      return result;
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
  }
}
