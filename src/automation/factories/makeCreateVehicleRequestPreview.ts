import { CreateVehicleRequestPreview } from "../../application/CreateVehicleRequestPreview";
import { InGoogleSheetsVehicleRequestRepository } from "../../infrastructure/repositories/InGoogleSheetsVehicleRequestRepository";

export function makeCreateVehicleRequestPreview() {
  const repository = new InGoogleSheetsVehicleRequestRepository();
  return new CreateVehicleRequestPreview(repository);
}
