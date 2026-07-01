/*import React, { useState } from 'react';

const Home = () => {

    const [a, setA] = useState(0);

    return (
        <div>
            <button onClick={() => setA(a + 1)}>Add</button>
            <p>{a}</p>
            <button onClick={() => setA(a - 1)}>Minus</button>
        </div>
    )
}
export default Home; */

/*import React, { useEffect } from 'react';

const Home = () => {

    const [a, setA] = React.useState(0);

    useEffect(() => {

        return console.log("showing effect")
    }, [a])

    return (
        <div>
            <button onClick={() => setA(a + 1)}>Add</button>
            <p>{a}</p>
            <button onClick={() => setA(a - 1)}>Minus</button>
        </div>
    )
}
export default Home;
*/

import React, {useContext, useEffect, useRef} from 'react';
import {Context} from './index';


const Row = () => {
    const data = useContext(Context);

    const customElement = useRef(null);

    useEffect(() => {
        console.log(customElement.current);
    }, [])

    return (
        <div ref={customElement} > {data}</div>
    )
}

export default Home;