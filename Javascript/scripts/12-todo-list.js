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

  todoList.forEach((todoObject, index) => {
    const { name, dueDate } = todoObject;
    const html =
      `<div>${name}</div>
        <div> ${dueDate}</div>
         <button 
         " class="delete-todo-button
         js-delete-todo-button">Delete</button>
        `;
    todoListisHTML += html;
  });

  document.querySelector('.js-todo-list')
    .innerHTML = todoListisHTML;

  document.querySelectorAll('.js-delete-todo-button')
    .forEach((deletebutton, index) => {
      deletebutton.addEventListener('click', () => {
        todoList.splice(index, 1);
            renderTodoList();
      })
    });
}

// document.querySelector('.js-add-todo-button')
// .addEventListener('click', () =>{
//   addTodo();
// });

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