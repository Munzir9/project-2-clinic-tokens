const clinic = createClinic({ limit: 20 });

const errorEl = document.getElementById("error");
const bookForm = document.getElementById("bookForm");
const bookName = document.getElementById("bookName");
const bookPhone = document.getElementById("bookPhone");
const cancelForm = document.getElementById("cancelForm");
const cancelToken = document.getElementById("cancelToken");
const callNextBtn = document.getElementById("callNextBtn");
const tokenList = document.getElementById("tokenList");

function showError(message) {
  errorEl.textContent = message;
}

function clearError() {
  errorEl.textContent = "";
}

function renderTokens() {
  const tokens = clinic.getTokens();
  tokenList.innerHTML = "";
  for (const t of tokens) {
    const li = document.createElement("li");
    li.textContent = `Token ${t.token}: ${t.name} (${t.phone}) — ${t.status}`;
    tokenList.appendChild(li);
  }
}

bookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearError();
  const result = clinic.book({
    name: bookName.value,
    phone: bookPhone.value,
  });
  if (result.ok) {
    bookName.value = "";
    bookPhone.value = "";
    renderTokens();
  } else {
    showError(result.error);
  }
});

cancelForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearError();
  const result = clinic.cancel(Number(cancelToken.value));
  if (result.ok) {
    cancelToken.value = "";
    renderTokens();
  } else {
    showError(result.error);
  }
});

callNextBtn.addEventListener("click", function () {
  clearError();
  const result = clinic.callNext();
  if (result.ok) {
    renderTokens();
  } else {
    showError(result.error);
  }
});

renderTokens();
