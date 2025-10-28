import { useRef, useState } from "react"
import swal from "sweetalert"

export const AddEvent = ({ myBasicCalender, mySetBasicCalender, myAdd, myName, myUpdate, updateC, myReplace }) => {

    const [thisM, setThisM] = useState()
    const [thisD, setThisD] = useState()
    const [typeEvent, setTypeEvent] = useState()//
    const [img, setImg] = useState()
    const addEventRef = useRef()
    const addImgRef = useRef()



    const eventIcons = {
        type:
            [
                { name: 'יום הולדת', img: ['🎂', '🥳', '🎁', '🎉', '🎊', '🎈'] },
                { name: 'חלאקה', img: ['👶', '🎉', '🎈', '🎁'] },
                { name: 'בת מצוה', img: ['👩🏻‍👧🏻', '🎂', '🥳', '👸', '🎀', '❤️'] },
                { name: 'חתונה', img: ['👰', '🤵', '💍', '💐', '💒'] },
                { name: 'בר מצוה', img: ['👨', '🤵', '💍', '💐', '🎂', '🥳'] },
                { name: 'הולדת תינוק', img: ['👶', '🎉', '🎈', '🎁', '🍼', '👣'] },
                { name: 'ברית', img: ['👶', '🎉', '🎈', '🎁', '🍼', '👣'] },
                { name: 'מבחן', img: ['📚', '📝', '✏️', '📖', '📅', '🗓️'] },
                { name: 'מסיבה', img: ['🎉', '🎈', '🎂', '🥳', '🎊', '🍾'] },
                { name: 'תזכורת', img: ['⏰', '📅', '🗓️', '🔔', '📌', '📍'] },
                { name: 'חוג', img: ['🩰', '🎨', '🎬', '🎤', '🎶', '🎸'] },
                { name: 'משחק ספורט', img: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐'] },
                { name: 'תור לרופא', img: ['🏥', '💊', '🩺', '💉', '🩹', '🩻'] },
                { name: 'חופשה', img: ['🏖️', '🌴', '🌊', '☀️', '🏝️', '🏕️'] },
                { name: 'טיול', img: ['🏖️', '🌴', '🌊', '☀️', '🏝️', '🏕️'] },
                { name: 'לימודים', img: ['🏫', '📚', '📝', '✏️', '📖', '📅'] },
                { name: 'עבודה', img: ['💼', '📈', '📊', '📅', '🗂️', '🖥️'] },
                { name: 'פגישה', img: ['🤝', '📅', '🗓️', '📍', '📌', '📝'] },
                { name: 'אירוע משפחתי', img: ['👪', '🎉', '🎈', '🎂', '🥳', '❤️'] },
                { name: 'אירוע חברתי', img: ['👫', '🎉', '🎈', '🎂', '🥳', '❤️'] },
                { name: 'אירוע קהילתי', img: ['🏘️', '🎉', '🎈', '🎂', '🥳', '❤️'] },
                { name: 'אירוע פוליטי', img: ['🏛️', '🗳️', '📜', '📅', '🗓️', '📍'] },
                { name: 'אירוע תרבותי', img: ['🎭', '🎨', '🎬', '🎤', '🎶', '🎸'] },
                { name: 'אירוע חינוכי', img: ['🏫', '📚', '📝', '✏️', '📖', '📅'] },
                { name: 'אירוע עסקי', img: ['💼', '📈', '📊', '📅', '🗂️', '🖥️'] },
                { name: 'אירוע טכנולוגי', img: ['💻', '📱', '🖥️', '⌨️', '🖱️', '🖲️'] },
                { name: 'אירוע אקולוגי', img: ['🌍', '🌱', '🌳', '🌿', '🍃', '🌾'] },
                { name: 'אירוע בריאות', img: ['🏥', '💊', '🩺', '💉', '🩹', '🩻'] },
                { name: 'אירוע כלכלי', img: ['💰', '📈', '📉', '💵', '💳', '💸'] },
                { name: 'אחר', img: [] }
            ]
    }

    const add = () => {
        const mounth = [...myBasicCalender.Mounths]
        const day = [...mounth[thisM].Days]
        const events = [...day[thisD].Events]
        if (events.length < 4) {
            const y = { type: eventIcons.type[typeEvent].img[img], text: eventIcons.type[typeEvent].name }
            events.push(y)
            day[thisD].Events = [...events]
            mounth[thisM].Days = [...day]
            mySetBasicCalender({ ...myBasicCalender, Mounths: mounth })
            swal('מצוין', `האירוע נוסף בהצלחה`, 'success')
        }
    }

    const addAnother = () => {
        const mounth = [...myBasicCalender.Mounths]
        const day = [...mounth[thisM].Days]
        const events = [...day[thisD].Events]
        if (events.length < 4) {
            const y = { type: addImgRef.current.value, text: addEventRef.current.value }
            events.push(y)
            day[thisD].Events = [...events]
            mounth[thisM].Days = [...day]
            mySetBasicCalender({ ...myBasicCalender, Mounths: mounth })
            swal('מצוין', `האירוע נוסף בהצלחה`, 'success')
        }
    }
    return <>
        <div id="index-form-container" className="IndexDiv main-container form-card top-fixed-buttons">
            {
                !updateC ?
                    <>
                        <button onClick={() => myAdd()} class="btn-primary container">saveCalendar</button>
                        <button onClick={() => myReplace()} class="btn-primary container">replaceCalendar</button>
                    </>
                    :
                    <>
                        <button onClick={() => myAdd()} class="btn-primary container">saveCalendar</button>
                        <button onClick={() => myUpdate()} class="btn-primary container">updateCalendar</button>
                    </>
            }
        <select onChange={(event) => setThisM(event.target.value)}>
                <option hidden selected>chooseMonth</option>
                {
                    myBasicCalender.Mounths.map((m, i) => <option value={i}>{m.name}</option>)
                }
            </select>
            {
                thisM ?
                    <>
                        <select onChange={(event) => setThisD(event.target.value)}>
                            <option hidden selected>chooseDate</option>
                            {
                                myBasicCalender.Mounths[thisM].Days.map((d, i) => <option value={i}>{d.name}</option>)
                            }
                        </select>
                    </>
                    :
                    null
            }
            {
                thisM && thisD ?
                    <>
                        <select onChange={(event) => setTypeEvent(event.target.value)}>
                            <option hidden selected>chooseEvent</option>
                            {
                                eventIcons.type.map((m, i) => <option value={i}>{m.name}</option>)
                            }
                        </select>
                    </>
                    :
                    null
            }
            {
                thisM && thisD && typeEvent ?
                    typeEvent == eventIcons.type.length - 1 ? <>
                        <input ref={addEventRef} placeholder="Enter text for the event" className="styled-input"></input>
                        <input ref={addImgRef} placeholder="Enter event type" className="styled-input"></input>
                        <button onClick={addAnother} className="btn-primary container">addEvent</button>
                    </>
                        :
                        <>
                            <select onChange={(event) => setImg(event.target.value)}>
                                <option hidden selected>chooseImg</option>
                                {
                                    eventIcons.type[typeEvent].img.map((m, i) => <option value={i}>{m}</option>)
                                }
                            </select>
                        </>
                    :
                    null
            }


            {
                thisM && thisD && typeEvent && img ?
                    typeEvent != eventIcons.type.length - 1 ?
                        <>
                            <button onClick={add} className="btn-primary container">addEvent</button>
                        </>
                        :
                        null
                    : null
            }
        </div>
    </>
}  