let history = JSON.parse(localStorage.getItem("historyCalcs")) || [];

function saveHistory(entry) {
  history.push(entry);
  localStorage.setItem("historyCalcs", JSON.stringify(history));
}
function renderHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";

  for (const entry of history) {
    const li = document.createElement("li");
    li.textContent = entry;
    list.appendChild(li);
  }
}
renderHistory();
