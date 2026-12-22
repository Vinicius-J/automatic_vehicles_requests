import showRequestResult from "./showRequestResult.js";
import verifyRequestData from "./verifyRequestData.js";
import {
  createRequestPreview,
  showForm,
  showPreview,
} from "./createRequestPreview.js";

const form = document.querySelector("#form-pedido");

const btnBack = document.querySelector("#btn-back");
const btnConfirm = document.querySelector("#btn-confirm");

async function startVehicleRequest() {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    showRequestResult("Solicitação de veículos iniciada...", "loading");

    const body = {
      startDay: document.querySelector("#startDay").value,
      lastDay: document.querySelector("#lastDay").value,
      txMaterial: document.querySelector("#txMaterial").value,
      itHoraEmbarque: document.querySelector("#itHoraEmbarque").value,
      txLogradouroDest: document.querySelector("#txLogradouroDest").value,
      nrLogradouroDest: document.querySelector("#nrLogradouroDest").value,
      txBairroDest: document.querySelector("#txBairroDest").value,
      estdest: document.querySelector("#estdest").value,
      ciddest: document.querySelector("#ciddest").value,
      itObservaçãoSolicMissao: document.querySelector(
        "#itObservaçãoSolicMissao",
      ).value,
    };

    try {
      const verifiedData = await verifyRequestData(body);

      if (!verifiedData.isSuccessful) {
        return showRequestResult(verifiedData.message, "error");
      }

      showRequestResult("Criando pré-visualização das solicitações", "loading");

      const preview = await createRequestPreview(verifiedData.data);

      if (!preview.isSuccessful) {
        return showRequestResult(preview.message, "error");
      }

      showRequestResult("Pré-visualização criada com sucesso", "success");

      showPreview(preview);

      btnBack.addEventListener("click", async () => {
        showRequestResult();
        return showForm();
      });

      btnConfirm.addEventListener("click", async () => {
        const resultRequest = await window.backend.startVehicleRequest(
          verifiedData.data,
        );

        if (!resultRequest.isSuccessful) {
          renderMessage(
            "Solicitação de veículos",
            "Erro ao realizar as solicitações",
          );
          return showRequestResult(resultRequest.message, "error");
        }
        return showRequestResult(resultRequest.message, "success");
      });
    } catch (err) {
      showRequestResult("An unexpected error occurred: " + err, "error");
      console.error(err);
    }
  });
}

export default startVehicleRequest();
