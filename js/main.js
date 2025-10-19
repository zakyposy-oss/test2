const siteName = document.getElementById("siteName");
const siteUrl = document.getElementById("siteUrl");
const addBtn = document.getElementById("addBtn");
const tbody = document.getElementById("tbody");
const msg = document.getElementById("msg");

let bookmarks = [];

if (localStorage.getItem("bookmarks")) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
  displayData();
}

addBtn.addEventListener("click", function () {
  if (validateInputs()) {
    const bookmark = {
      name: siteName.value.trim(),
      url: normalizeUrl(siteUrl.value.trim()),
    };
    bookmarks.push(bookmark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    displayData();
    clearInputs();
  }
});

function displayData() {
  let data = "";
  for (let i = 0; i < bookmarks.length; i++) {
    data += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarks[i].name}</td>
        <td><button class="visit" onclick="visitSite('${bookmarks[i].url}')">Visit</button></td>
        <td><button class="delete" onclick="deleteBookmark(${i})">Delete</button></td>
      </tr>
    `;
  }
  tbody.innerHTML = data;
}


function visitSite(url) {
  window.open(url, "_blank");
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayData();
}

function clearInputs() {
  siteName.value = "";
  siteUrl.value = "";
  msg.innerText = "";
}

function validateInputs() {
  if (siteName.value.trim().length < 3) {
    msg.innerText = "Site name must contain at least 3 characters ";
    return false;
  }

  if (!isValidUrl(siteUrl.value.trim())) {
    msg.innerText = "Site URL must be a valid one (https://google.com)";
    return false;
  }

  msg.innerText = "";
  return true;
}

function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function normalizeUrl(url) {
  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }
  return url;
}




