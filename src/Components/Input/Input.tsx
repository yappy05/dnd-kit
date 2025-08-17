import React, {useState} from 'react';
import './Input.css'

const Input = ({onSubmit}) => {
    const [input, setInput] = useState("")
    const handleSubmit = () => {
        if (!input) return;
        onSubmit(input)
        setInput("")
    }
    return (
        <div className={'container'}>
            <input type="text" className={'input'} value={input} onChange={event => setInput(event.target.value)}/>
            <button onClick={handleSubmit} className={'button'}>Add</button>
        </div>
    );
};

export default Input;
