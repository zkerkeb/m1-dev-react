import { useState, useEffect } from 'react';


const Counter = () => {
    const [count, setCount] = useState(10);
    const [count2, setCount2] = useState(20);
    useEffect(() =>{
        console.log('count', count);
        document.title = `Compteur: ${count} oui`;
    }, [count])


    const increment = (countValue) => {
        setCount(count + countValue);
    }



    return(
        <div>
            <h1>Counter</h1>
            <h2>Compteur : {count}</h2>
            <button onClick={() => increment(2)}>Increment</button>
            <h2>Compteur 2 : {count2}</h2>
            <button onClick={() => setCount2(count2 + 1)}>Increment</button>
            <button>Decrement</button>
        </div>
    )
}

export default Counter;