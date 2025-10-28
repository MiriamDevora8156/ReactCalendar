import { useEffect, useState } from "react";
import { AddEvent } from "./AddEvent";

export const Index = ({ mySetChoose, mySetBasicCalender, mySetFlag, setColor, setColorText, mySuperBasicCalander, setName, setUpdateC }) => {
   const [flagC, setflagC] = useState(false)

   let arrCalander = JSON.parse(window.localStorage.getItem("basicCalender"))
   const effect = (e) => {
      if (e == 0) {
         mySetChoose(true)
         setflagC(false)
         mySetFlag(false)
         setColor("")
         setColorText("")
         setName("")
         mySetBasicCalender(mySuperBasicCalander)
         setUpdateC(false)
      }
      else {
         mySetChoose(false)
         mySetFlag(false)
         setflagC(true)
         setUpdateC(true)
      }
   }

   const show = (i) => {
      mySetBasicCalender(arrCalander[i].basicCalender)
      setColor(arrCalander[i].style.color)
      setColorText(arrCalander[i].style.colorText)
      setName(arrCalander[i].name)
      mySetFlag(false)
      mySetChoose(true)
      setflagC(false)
   }

   return <>
      <div id="index-form-container" className="IndexDiv main-container form-card">
         <h1>What do you want to create?</h1>
         {
            arrCalander != "" ?
               <>
                  <button onClick={() => effect(0)} value={0} class="btn-primary container">Create new calendar</button>
                  <button onClick={() => effect(1)} value={1} class="btn-primary container">Saved calendar</button>
               </>
               :
               <>
                  <button onClick={() => effect(0)} value={0} class="btn-primary container">Create new calendar</button>
               </>
         }
         {flagC && arrCalander != "" ?
            <>
               <br></br><select onChange={(event) => show(event.target.value)}>
                  <option hidden selected>chooseCalendar</option>
                  {
                     arrCalander.map((calander, i) => <option value={i}>{calander.name}</option>)
                  }
               </select>
               <br></br>
            </>
            :
            null}
      </div>
   </>

}
