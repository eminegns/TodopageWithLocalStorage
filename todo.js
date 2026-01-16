const form = document.getElementById("todoForm");
const addInput = document.getElementById("todoText");
const todoList = document.getElementById("listGroup");
const firstCardBody = document.querySelectorAll("#cardBody")[0];
const secondCardBody = document.querySelectorAll("#cardBody")[1];
const clearButton = document.getElementById("clearButton");
let todos = [];
runEvents();
function runEvents() {
    form.addEventListener("submit", addTodo);
    document.addEventListener("DOMContentLoaded", pageLoaded);
    secondCardBody.addEventListener("click", removeTodoToUI);
    clearButton.addEventListener("click", allTodosEverywhere);

}
function addTodo(e) {
    const inputText = addInput.value.trim();
    const date = new Date().toLocaleDateString('tr-TR');
    if (inputText == null || inputText == "") {
        alert("lütfen değer giriniz!!!");
    } else {
        addTodoToUI(inputText, date);
        addToStorage(inputText, date);
    }
    e.preventDefault();
}
function addTodoToUI(newTodo, date) {
    const li = document.createElement("li");
    li.className = "listGroupItem";
    li.innerHTML = `
      <div>
            <span>${newTodo}</span>
            <br>
            <small class="text-muted" style="font-size: 11px;">${date}</small>
        </div>
    `;
    const a = document.createElement("a");
    a.className = "item";
    a.href = "#";

    const i = document.createElement("i");
    i.className = "fa fa-remove";

    a.appendChild(i);
    li.appendChild(a);
    todoList.appendChild(li);
    addInput.value = "";

}

function addToStorage(newTodo) {
    checkStorage();
    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
}
function checkStorage() {
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
}
function pageLoaded() {
    checkStorage();
    todos.forEach(function (todo) {
        addTodoToUI(todo);
    })
}
function allTodosEverywhere() {
    const todosListesi = document.getElementById("listGroup");
    if (todosListesi.firstElementChild) {
        todosListesi.innerHTML = "";
        todos = [];
       localStorage.removeItem("todos");

    } else {
        alert("silmek için en az bir todo olmalıdır.");
    }
}
function removeTodoToUI(e) {
    if (e.target.className === "fa fa-remove") {
        const todoLi = e.target.parentElement.parentElement;
        const todoText = todoLi.querySelector("span").textContent;
        todoLi.remove();

        removeTodoToStorage(todoText);

    }
}
function removeTodoToStorage(removeTodo) {
    checkStorage();
    todos.forEach(function (todo, index) {
        if (removeTodo === todo) {
            todos.splice(index, 1);
        }
    })
    localStorage.setItem("todos", JSON.stringify(todos));
}