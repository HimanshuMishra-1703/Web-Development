function TodoItem2(){
  let toDoName = "Go to college";
  let toDoDate = "10/02/2023";
  return (
    <div class="container">
  

  <div class="row kg-row">
    <div class="col-4">{toDoName}</div>
    <div class="col-4">{toDoDate}</div>
    <div class="col-2">
    <button type="button" class="btn btn-danger kg-button">Delete</button>
    </div>
  </div>
  </div>
  )
  
}
export default TodoItem2;