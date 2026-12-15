const form = document.querySelector("#form-pedido");
const preview = document.querySelector("#request-preview");
const btnBack = document.querySelector("#btn-back");
const btnConfirm = document.querySelector("#btn-confirm");

async function previewRequest(verifiedData) {
  try {
    return await window.backend.previewRequestData(verifiedData);
  } catch (err) {
    showRequestResult(
      "An unexpected error occurred while verify request: " + err,
      "error",
    );
    console.error(err);
  }
}

btnBack.addEventListener("click", async () => {
  showForm();
});

btnConfirm.addEventListener("click", async () => {});

function showForm() {
  form.hidden = false;
  preview.hidden = true;
}

function showPreview() {
  form.hidden = true;
  preview.hidden = false;
}

export { previewRequest, showForm, showPreview };
