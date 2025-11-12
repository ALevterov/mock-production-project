import {useState} from 'react';
import classes from './Counter.module.scss'
export const Counter = () => {
    const [counter, setCounter] = useState(0)

    console.log('classes', classes)
    const increment = () => {
        setCounter(counter + 1)
    }
    return (
        <div>
            <div className={classes.green}>Счетчик: {counter}</div>
            <button className={classes.button} onClick={increment}>Increment</button>
        </div>
    );
};

