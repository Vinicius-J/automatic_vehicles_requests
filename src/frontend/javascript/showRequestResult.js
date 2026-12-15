const requestResult = document.querySelector("#request-result");

export default function showRequestResult(message, status) {
  requestResult.className = status;
  requestResult.querySelector("#result").textContent = message;
}
