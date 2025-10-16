var bookmarkNameInput = document.getElementById("bookmarkName");
var bookmarkUrlInput = document.getElementById("bookmarkUrl");

// array
var bookList = [];

if (localStorage.getItem("productContainer") !== null) {
    bookList = JSON.parse(localStorage.getItem("productContainer"));
    displayData();
}

// add
function addBook() {
    if (validationName() == true && validationUrl() == true) {
        var book = {
    name: bookmarkNameInput.value.trim(),
    url: bookmarkUrlInput.value.trim(),
    };


    bookList.push(book);
    displayData();
    localStorage.setItem("productContainer", JSON.stringify(bookList));
    clearForm();
    }
    else
    {
        showRulesPopup();
    }
}

// clear
function clearForm() {
    bookmarkNameInput.value = "";
    bookmarkUrlInput.value = "";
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





//  التحقق من الاسم
function validationName()
{
    var text = bookmarkNameInput.value ;
    var regex = /^[A-Za-z ]{3,}$/
    if(regex.test(text) )
    {
        bookmarkNameInput.classList.add('is-valid')
        bookmarkNameInput.classList.remove('is-invalid')
        return true;
    }
    else
    {
        bookmarkNameInput.classList.add('is-invalid')
        bookmarkNameInput.classList.remove('is-valid')
        return false;
    }

}


//  التحقق من الرابط
function validationUrl()
{
    var text = bookmarkUrlInput.value ;
    var regex = /^(https?:\/\/).+/

    if(regex.test(text) )
    {
        bookmarkUrlInput.classList.add('is-valid')
        bookmarkUrlInput.classList.remove('is-invalid')
        return true;
    }
    else
    {
        bookmarkUrlInput.classList.add('is-invalid')
        bookmarkUrlInput.classList.remove('is-valid')
        return false;
    }

}
