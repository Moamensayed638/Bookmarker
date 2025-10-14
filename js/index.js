var BookmarkNameInput = document.getElementById("BookmarkName");
var BookmarkURLInput = document.getElementById("BookmarkURL");

// array
var bookList = [];

if (localStorage.getItem("productContainer") !== null) {
    bookList = JSON.parse(localStorage.getItem("productContainer"));
    displayData();
}

// add
function addBook() {
   var book = {
    name: BookmarkNameInput.value.trim(),
    url: BookmarkURLInput.value.trim(),
    };

    //          التحقق من صحة البيانات
    if (!validateName(book.name) || !validateUrl(book.url)) {
        showRulesPopup();
        return;
    }

    bookList.push(book);
    displayData();
    localStorage.setItem("productContainer", JSON.stringify(bookList));
    clearForm();
}

// clear
function clearForm() {
    BookmarkNameInput.value = "";
    BookmarkURLInput.value = "";
    }

// عرض البيانات
function displayData() {
    var cartona = "";

    for (var i = 0; i < bookList.length; i++) {
        cartona += `
        <tr>
            <td>${i + 1}</td>
            <td>${bookList[i].name}</td>
            <td>
            <a href="${bookList[i].url}" target="_blank" class="btn btn-visit">
                <i class="fa-solid fa-eye pe-2"></i>Visit
            </a>
            </td>
            <td>
            <button onclick="deletItem(${i})" class="btn btn-danger">
                <i class="fa fa-trash"></i> Delete
            </button>
            </td>
        </tr>`;
    }

    document.getElementById("tableData").innerHTML = cartona;
}

// Delete
    function deletItem(indexItem) {
    bookList.splice(indexItem, 1);
    displayData();
    localStorage.setItem("productContainer", JSON.stringify(bookList));
}

//  التحقق من الاسم
function validateName(name) {
    return name.length >= 3;
}

//  التحقق من الرابط
function validateUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch (err) {
        return false;
    }
}

//  popup  SweetAlert2
function showRulesPopup() {
  Swal.fire({
    icon: "error",
    title: "Invalid Input ⚠️",
    html: `
      <ul style="text-align:left; line-height:1.8;">
        <li>🟢 Site name must contain at least <b>3 characters</b>.</li>
        <li>🔵 Site URL must start with <b>http://</b> or <b>https://</b>.</li>
        <li>🟣 Example: <code>https://www.example.com</code></li>
      </ul>
    `,
    confirmButtonText: "Got it!",
    confirmButtonColor: "#3085d6",
  });
}
