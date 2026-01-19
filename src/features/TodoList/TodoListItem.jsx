import React, { useState, useEffect, useRef } from 'react';
import TextInputWithLabel from '../../shared/TextInputWithLabel.jsx';

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [workingTitle, setWorkingTitle] = useState(todo.title); 
    
    // Create the ref for auto-focus
    const editInputRef = useRef(null);

    // Trigger focus whenever isEditing becomes true
    useEffect(() => {
        if (isEditing && editInputRef.current) {
            editInputRef.current.focus();
        }
    }, [isEditing]);

    const handleEdit = (event) => {
        setWorkingTitle(event.target.value);
    };

    const handleCancel = () => {
        setWorkingTitle(todo.title); 
        setIsEditing(false); 
    };

    const handleUpdate = (event) => {
        event.preventDefault(); 
        if (!isEditing) return; 
        onUpdateTodo({ ...todo, title: workingTitle }); 
        setIsEditing(false); 
    };

    return (
        <li>
            {isEditing ? (
                <form onSubmit={handleUpdate}> 
                    <TextInputWithLabel
                        elementId={`edit-todo-${todo.id}`}
                        labelText="Edit Todo"
                        value={workingTitle}
                        onChange={handleEdit}
                        inputRef={editInputRef} // Passing the ref to your custom prop
                    />
                    <button type="button" onClick={handleCancel}>Cancel</button> 
                    <button type="button" onClick={handleUpdate}>Update</button> 
                    <button type="submit">Save</button> 
                </form>
            ) : (
                <>
                    <input
                        type="checkbox"
                        checked={todo.isCompleted}
                        onChange={() => onCompleteTodo(todo.id)}
                    />
                    <span onClick={() => setIsEditing(true)}>{todo.title}</span>
                </>
            )}
        </li>
    );
}

export default TodoListItem;