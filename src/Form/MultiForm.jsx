import React, { useState } from "react"
import './Style.css'

export const MultiForm = (props) => {

    let steps = React.Children.toArray(props.children)
    const [num, setNum] = useState(0)

    const prev = () => {
        if (num > 0)
            setNum(num - 1)
    }

    const next = () => {
        if (num < steps.length - 1)
            setNum(num + 1)
    }

    const currentChiled = () => {
        return React.cloneElement(steps[num])
    }
    
    return <>
        <div className="mainDiv">
            <div className="formDiv">
                <div className="stepDiv">
                    {steps.map((x, i) => <button onClick={() => setNum(i)}>{i + 1}</button>)}
                </div>
                {currentChiled()}
            </div>
            <button className="btn" onClick={prev}>Return</button>
            <button className="btn" onClick={next}>Next</button>
        </div>
    </>
}