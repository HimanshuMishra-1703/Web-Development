let todoList = [
    {
    item: 'buy',
    dueDate: '10/2/2023',
    },
    {
        item: 'sell',
        dueDate: '10/2/2023',
    }
];
displayItems();


function addTodo(){
    let inputElement = document.querySelector('#todobutton');
    let dateElement = document.querySelector('#todoDate');
    let todoItem = inputElement.value;
    let todoDate = dateElement.value;
    todoList.push({item: todoItem, dueDate: todoDate});
    inputElement.value = '';
    dateElement.value = '';
    displayItems();

}

function displayItems(){
    let containerElement = document.querySelector('.todoContainer');
    
    let newHtml = '';
    for(let i = 0; i<todoList.length; i++){
        let{item,dueDate} = todoList[i];
        newHtml += `
        
        <span>${item}</span>
        <span>${dueDate}</span>
        <button onclick = "todoList.pop(); displayItems();">Delete</button>
        
        `;
        }
        containerElement.innerHTML = newHtml;
    
}

