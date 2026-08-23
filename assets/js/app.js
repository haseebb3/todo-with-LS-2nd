const todoForm = document.getElementById("todoForm");
const todoInputControl = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodoBtn");
const updateTodoBtn = document.getElementById("updateTodoBtn");
const todoList = document.getElementById("todoList");

let defaultTodos = [
  {
    todoItem: "AWS",
    todoId: "101",
    
  },
  {
    todoItem: "Render",
    todoId: "102",
  },
  {
    todoItem: "Git/GitHub",
    todoId: "103",
  },
];

let getLocalStorageData = localStorage.getItem("todosArr");
let todosArr;
if (getLocalStorageData) {
  todosArr = JSON.parse(getLocalStorageData);
} else {
  todosArr = defaultTodos;
  localStorage.setItem("todosArr", JSON.stringify(todosArr));
}

function saveLocalStorage() {
  localStorage.setItem("todosArr", JSON.stringify(todosArr));
}

// read
function showRecentTodos(arr) {
  let res = ``;
  arr.forEach((el) => {
    res += `   <li class="list-group-item d-flex justify-content-between align-items-center" id="${el.todoId}">
                  <strong>${el.todoItem}</strong>
                  <div>
                    <button onclick="onTodoEditHandler(this)" class="btn btn-sm btn-outline-primary mr-2">Edit</button>
                    <button onclick="onCrossOffHandler(this)" class="btn btn-sm btn-outline-warning">CrossOff</button>
                    <button onclick="onTodoDeleteHandler(this)" class="btn btn-sm btn-danger ml-2">Delete</button>
                  </div>
                </li>`;
  });
  todoList.innerHTML = res;
}

showRecentTodos(todosArr);

// create
function onFormSubmitHandler(event) {
  event.preventDefault();
  let todoObj = {
    todoItem: todoInputControl.value,
    todoId: Date.now().toString(),
  };
  todoForm.reset();
  todosArr.push(todoObj);
  saveLocalStorage();

  let newLi = document.createElement("li");
  newLi.className =
    "list-group-item d-flex justify-content-between align-items-center";
  newLi.id = todoObj.todoId;
  newLi.innerHTML = `<strong>${todoObj.todoItem}</strong>
                  <div>
                    <button onclick="onTodoEditHandler(this)" class="btn btn-sm btn-outline-primary mr-2">Edit</button>
                    <button onclick="onCrossOffHandler(this)" class="btn btn-sm btn-outline-warning">CrossOff</button>
                    <button onclick="onTodoDeleteHandler(this)" class="btn btn-sm btn-danger ml-2">Delete</button>
                  </div>`;
  todoList.append(newLi);
}

//edit
function onTodoEditHandler(ele) {
  const editId = ele.closest("li").id;
  const editObj = todosArr.find((el) => el.todoId === editId);
  updateTodoBtn.dataset.updateId = editId;
  // patch data
  todoInputControl.value = editObj.todoItem;
  addTodoBtn.classList.add("d-none");
  updateTodoBtn.classList.remove("d-none");
}

//update
function onTodoUpdateHandler() {
  const updateIds = this.dataset.updateId;
  let updateObj = {
    todoItem: todoInputControl.value,
    todoId: updateIds,
  };
  const updateindex = todosArr.findIndex(el => el.todoId === updateIds);
  todosArr[updateindex] = updateObj;
  saveLocalStorage();
  todoForm.reset();

  //ui update
  document.getElementById(updateIds).querySelector("strong").innerText = updateObj.todoItem;

  updateTodoBtn.classList.add("d-none");
  addTodoBtn.classList.remove("d-none");
}

// delete

function onTodoDeleteHandler(ele) {
  const deleteId = ele.closest("li").id;
  let isConfirm = confirm(
    "are you sure you want to delete todo with id : " + deleteId,
  );
  if (isConfirm) {
    const deleteIndex = todosArr.findIndex((el) => el.todoId === deleteId);
    todosArr.splice(deleteIndex, 1);
    saveLocalStorage();
    ele.closest("li").remove();
  }
}

//onCrossOff
function onCrossOffHandler(ele){
  let crossOffId = ele.closest("li").id;
  // let crossObj = todosArr.find(el => el.todoId === crossOffId);
  let crossOffLi = document.getElementById(crossOffId);
//  crossOffLi.querySelector("strong").style.textDecoration = "line-through";
crossOffLi.querySelector("strong").classList.toggle("lineThrough");
}


todoForm.addEventListener("submit", onFormSubmitHandler);
updateTodoBtn.addEventListener("click", onTodoUpdateHandler);
