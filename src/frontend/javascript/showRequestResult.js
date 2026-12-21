const requestResult = document.querySelector("#request-result");

export default function showRequestResult(message = "", status = "disable") {
  if (status === "disable") {
    requestResult.className = status;
    requestResult.querySelector("#result").textContent = message;
    return;
  }
  requestResult.className = status;
  requestResult.querySelector("#result").textContent = message;
}
