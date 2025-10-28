import { useState } from "react";

export const Calander = ({ myColor, myColorText, myName, myBasicCalender }) => {

    const dayOfWeek = ['ראשון', ' שני', ' שלישי', ' רביעי', ' חמישי', ' שישי ', 'שבת'];
    const monthColors = ['mounth-red', 'mounth-pinck', 'mounth-orange', 'mounth-yellow', 'mounth-green', 'mounth-durkGrin', 'mounth-turciz', 'mounth-blue', 'mounth-durkBlue', 'mounth-purple', 'mounth-broun', 'mounth-gray',]

    return <>
        {/* <h1 className="h1NAME">The Calendar name is: {myName}</h1> */}
        <h1 className="h1NAME">{myName}</h1>
        <div className="basicCalander" style={{ color: myColorText }}>
            {
                myBasicCalender.Mounths.map((mounth, i) => {
                    return <>
                        <div className={`mounth ${monthColors[i % monthColors.length]}`}>
                            <h3 id="Mh3">{mounth.name}</h3>
                            <div className="dayOfWeek">
                                {
                                    dayOfWeek.map((day) => {
                                        return <>
                                            <div className="dName">
                                                <h4 className="dName">{day}</h4>
                                            </div>
                                        </>
                                    })
                                }
                            </div>
                            {
                                Array.from({ length: mounth.Days[0].dayOfWeek - 1 }, () => {
                                    { return <div className="day" style={{ backgroundColor: myColor }}></div> }
                                })}
                            {mounth.Days.map((day) => {
                                return <>
                                    <div className="day" style={{ backgroundColor: myColor }}>
                                        <h4 className="h4Days">{day.name}</h4>
                                        {
                                            day.Events.map((events) => {
                                                return <>
                                                    <div className="dayEvent">
                                                        <p className="EventName">{events.type}{events.text}</p>
                                                    </div>
                                                </>
                                            })
                                        }
                                    </div>
                                </>
                            })
                            }
                            {Array.from({ length: 7 - mounth.Days[mounth.Days.length - 1].dayOfWeek }, () => {
                                { return <div className="day" style={{ backgroundColor: myColor }}></div> }
                            })}
                        </div>
                    </>
                })
            }
        </div>
    </>
}


