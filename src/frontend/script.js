import "./javascript/showInfo.js";

import verifyRequestData from "./javascript/verifyRequestData.js";
import { previewRequest, showForm, showPreview } from "./javascript/preview.js";
import showRequestResult from "./javascript/showRequestResult.js";

document
  .querySelector("#form-pedido")
  .addEventListener("submit", async (event) => {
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

      showPreview();

      showRequestResult(
        "Aguarde enquanto a pré-vizualização está sendo criada",
        "loading",
      );

      const preview = await previewRequest(verifiedData);

      // const resultRequest = await window.backend.startVehicleRequest(
      //   verifiedData.data,
      // );

      // if (resultRequest.isSuccessful) {
      //   showRequestResult(resultRequest.message, "success");
      // } else {
      //   showRequestResult(resultRequest.message, "error");
      // }
    } catch (err) {
      showRequestResult("An unexpected error occurred:" + err, "error");
      console.error(err);
    }
  });
