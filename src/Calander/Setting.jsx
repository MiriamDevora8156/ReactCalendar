import { useRef, useState } from "react";
import swal from "sweetalert";

export const Setting = ({ setColor, setColorText, setName, myName, mySetFlag }) => {

    const currentNameRef = useRef()

    const addName = () => {
        debugger
        if (currentNameRef.current.value != "") {
            setName(currentNameRef.current.value);
            mySetFlag(true);
        }
        else if (myName != "") {
            mySetFlag(true);
        }
        else if (!myName) { swal('אופסס', `יש להכניס שם ללוח`, 'warning') }
    }

    const saveName = (name) => {
        setName(name);
    }
    return <>
        <div id="index-form-container" className="IndexDiv main-container form-card">
            <h3>Choose a name for your calendar:</h3>
            {/* <div className="input-wrapper width-50"> */}
            <input type="text" onBlur={(event)=>{saveName(event.target.value)}} ref={currentNameRef} placeholder="The Calendar name is..." className="form-input styled-input"></input><br></br>
            {/* <label>The Calendar name is...</label> */}
            {/* </div> */}
            <h3>Choose a color for the background:</h3>
            <input type="color" onBlur={(e) => { setColor(e.target.value) }} className="color-input-style"></input><br></br>
            <h3>Choose a color for the letters:</h3>
            <input type="color" onBlur={(e) => { setColorText(e.target.value) }} className="color-input-style"></input><br></br><br></br>
            <button onClick={() => addName()} className="btn-primary container">Add Events</button><br></br>
        </div>
    </>
}