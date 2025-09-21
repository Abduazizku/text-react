import React, { useState } from 'react';
import Input from '../Input/Input';
import Button from '../Button/Button';
import List from '../List/List';

function TextInput() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState([]);

  const AddItem = () => {
     if (input.trim()) {
       setTodos([...todos, { id: Date.now(), text: input }]);
       setInput("");
     }
   };
   
   const handleDeletetodo = (id) => {
     setTodos(todos.filter((todo) => todo.id !== id));
   };
  return (
    <div className="App">
      <Input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        pl="Text kiriting"
      />
      <Button onClick={AddItem} title='Add text'/>

      
        <List todos={todos}   handleDeletetodo={handleDeletetodo}/>
     
    </div>
  );
}

export default TextInput;
