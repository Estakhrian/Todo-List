let $ = document;
let inputElem = $.querySelector("input");
let addTodoForm = $.querySelector(".add");
let todoUlElem = $.querySelector(".todos");
let title = $.querySelector(".title")


// در این فانک ال آی جدید یعنی همون تودو جدید ساخته میشه و به یو ال اضافه میشه
function addNewTodo(newTodoValue) {
  let newTodoLi = $.createElement("li");
  newTodoLi.className =
    "list-group-item d-flex justify-content-between align-items-center";

  let newTodoTitleSpan = $.createElement("span");
  newTodoTitleSpan.innerHTML = newTodoValue;

  let newTodoTrash = $.createElement("i");
  newTodoTrash.className = "fa fa-trash-o delete";


  newTodoTrash.addEventListener('click', function (event) { //=> روی هر سطل آشغال یه رویداد ست میشه و تا روش کلیک شد کل تودو مربوطه حذف بشه
    event.target.parentElement.remove()

    title.innerHTML = "your (" + newTodoValue + ") Todo deleted"
    title.classList.add("deleteNotification")
    deleteNotification()
  })

  newTodoLi.append(newTodoTitleSpan, newTodoTrash);

  todoUlElem.append(newTodoLi);

    title.innerHTML = "new todo added"
    title.classList.add('addNotification')
    addNotification()




  console.log(newTodoLi);
}


// در این فانک از رفتار پیش فرض فرم موقع اینتر زدن جلوگیری میشه 
addTodoForm.addEventListener("submit", function (event) {
  event.preventDefault();
});


//این فانک به ازای هر بار تایپ در اینپوت اچرا میشه
inputElem.addEventListener("keydown", function (event) {

  //محتوا اینپوت در یه متغییر ذخیره میشه
  let newTodoValue = event.target.value.trim();

  // چک میشه که دکمه فشرده شده اگر اینتر هست یه کاریو انجام بده
  if (event.keyCode === 13) {

    if (newTodoValue) {
      // اگر دکمه فشرده شده اینتر بود و متغییر حاوی محتوای اینپوت تراسی ولیو بود اول محتوا اینپوت خالی میشه و بعد یه فانک اچرا میشه
      inputElem.value = "";
      addNewTodo(newTodoValue);  // => در این فانک تودو جدید ساخته میشه با المنت ال آی

    } else {
      // اگر دکمه فشرده شده اینتر بود اما متغییر حاوی محتوای اینپوت فالسی ولیو بود یه ارور میده
      title.innerHTML = "Please insert correct value"
      title.classList.add("wrongNotification")
      inputElem.value = ""
      wrongNotification()
    }
  }
});


function wrongNotification() {

  setTimeout(() => {
    title.innerHTML = ""
    title.classList.remove("wrongNotification")
  }, 2000)
}


function deleteNotification() {
  setTimeout(() => {
    title.innerHTML = ""
    title.classList.remove("deleteNotification")
  }, 2000)
}


function addNotification() {
  setTimeout(() => {
    title.innerHTML = ""
    title.classList.remove("addNotification")
  }, 2000)
}