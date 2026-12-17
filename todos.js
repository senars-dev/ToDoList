let input = prompt("What do you want to do?");
const todos = [ 'study', 'go jogging'];

while (input !='quit' && input != 'q'){
  if(input == 'list'){
    for(let i=0;i<todos.length;i++){
      console.log(`${i}:${todos[i]}`);
    }
  }
  else if(input == 'new'){
    let newTodo = prompt('What do you want to add?');
    todos.push(newTodo);
    console.log(`${newTodo} added!`);
  }
  else if(input == 'delete'){
    let index = prompt('What do you want to delete?');
    parseInt(index);
     let deleted = todos.splice(index,1);
    console.log(`Ok, you deleted ${deleted}`);
  }
  input = prompt("What do you want to do?");
}
if(input == 'quit' || input == 'q'){
  console.log("Ok quit the app");
}