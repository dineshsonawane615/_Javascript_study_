const todoList = [{
  name: 'watch',
  dueDate: '2022-12-09'
}, {
  name: 'cycle',
  dueDate: '2022-12-09'
}];

renderTodoList();

function renderTodoList() {
  let todoListisHTML = '';
  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    // const name = todoObject.name;
    // const dueDate = todoObject.dueDate;
    const { name, dueDate } = todoObject;
    const html =
      `<div>${name}</div>
        <div> ${dueDate}</div>
         <button onclick="
            todoList.splice(${i}, 1);
            renderTodoList();
         " class="delete-todo-button">Delete</button>
        `;
    todoListisHTML += html;
  }
  console.log(todoListisHTML);

  document.querySelector('.js-todo-list')
    .innerHTML = todoListisHTML;
}

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;
  // console.log(name);

  const dateInputElement = document.querySelector('.js-due-date-input');
  const dueDate = dateInputElement.value;

  todoList.push({
    // name:name,
    // dueDate:dueDate
    name,
    dueDate
  });
  console.log(todoList);
  inputElement.value = '';

  renderTodoList();
}