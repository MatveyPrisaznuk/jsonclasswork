const inputRef = document.querySelector("#bookmarkInput");
const listRef = document.querySelector("#bookmarkList");
const btnRef = document.querySelector("#addBookmarkBtn");

const bookArray = [];

btnRef.addEventListener("click", () => {
  const urlValue = inputRef.value.trim();
  if (urlValue) {
    bookArray.push(urlValue);
    inputRef.value = "";
    renderArray();
  }
});

function renderArray() {
  const item = bookArray
    .map((url, index) => {
      return `<li class="list__item">
        <a href="${url}" class="link">${url}</a>
        <button id="addBookmarkBtn" data-action="${index}">X</button>
    </li>`;
    })
    .join("");
  listRef.innerHTML = item;
}

listRef.addEventListener("click", (event) => {
  const target = event.target.nodeName;
  const index = event.target.dataset.action;
  if (target !== "BUTTON") {
    return;
  }
  bookArray.splice(index, 1);
  renderArray();
});


//---------------------------------

const inputNameEl = document.querySelector("#username");
const inputPassEl = document.querySelector("#password");
const btnEl = document.querySelector("#saveBtn");

