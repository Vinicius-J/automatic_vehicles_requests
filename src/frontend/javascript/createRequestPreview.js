import { renderPreview } from "./renderPeview.js";

const form = document.querySelector("#form-pedido");
const preview = document.querySelector("#request-preview");

export async function createRequestPreview(verifiedData) {
  disableInputs();
  try {
    const previewResult =
      await window.backend.createVehicleRequestPreview(verifiedData);

    if (!previewResult.isSuccessful) {
      return {
        isSuccessful: previewResult.isSuccessful,
        message: previewResult.message,
        data: previewResult.data,
      };
    }
    return previewResult;
  } catch (err) {
    return {
      isSuccessful: false,
      message: "An error occurred when create preview: " + err,
    };
  }
}

export function showForm() {
  enableInputs();
  form.hidden = false;
  preview.hidden = true;
}

export function showPreview(previewData) {
  if (renderPreview(previewData)) {
    form.hidden = true;
    preview.hidden = false;
  }
}

export function disableInputs() {
  const inputs = form.querySelectorAll("input");
  const textareas = form.querySelectorAll("textarea");
  inputs.forEach((input) => {
    input.disabled = true;
  });
  textareas.forEach((textarea) => {
    textarea.disabled = true;
  });
}

export function enableInputs() {
  const inputs = form.querySelectorAll("input");
  const textareas = form.querySelectorAll("textarea");
  inputs.forEach((input) => {
    input.disabled = false;
  });
  textareas.forEach((textarea) => {
    textarea.disabled = false;
  });
}
