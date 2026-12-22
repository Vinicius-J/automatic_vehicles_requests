export function renderPreview(previewResponse) {
  if (!previewResponse.isSuccessful || !previewResponse.data) {
    return false;
  }

  const { summary, requests } = previewResponse.data;

  document.querySelector("#total-days").textContent = summary.totalDays;

  document.querySelector("#total-requests").textContent = summary.totalRequests;

  document.querySelector("#total-drivers").textContent = summary.totalDrivers;

  const requestsList = document.querySelector("#requests-list");

  requestsList.replaceChildren();

  const fragment = document.createDocumentFragment();

  for (const request of requests) {
    const row = document.createElement("div");
    row.className = "request-row";

    const sequence = document.createElement("span");
    sequence.className = "request-sequence";
    sequence.textContent = String(request.sequence).padStart(2, "0");

    const date = document.createElement("span");
    date.className = "request-date";

    const [day, month, year] = request.date.split("/");
    date.textContent = `${day}/${month}/${year}`;

    const saram = document.createElement("span");
    saram.className = "request-saram";
    saram.textContent = request.driver;

    row.append(sequence, date, saram);

    fragment.appendChild(row);
  }

  requestsList.appendChild(fragment);

  return true;
}
