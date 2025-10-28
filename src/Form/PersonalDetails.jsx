export const PersonalDetails = ({setFirstName, setLastName, setId}) => {
    return <>
        <h1>פרטים אישיים</h1>
        <form>
            <label>תעודת זהות</label>
            <input autofocus pattern="\d{9}" required onBlur={e=>{setId(e.target.value)}}></input>
            <label>שם פרטי</label>
            <input pattern="\d[א-ת]{,2}" onBlur={e=>{setFirstName(e.target.value)}}></input>
            <label>שם משפחה</label>
            <input pattern="\d[א-ת]{,2}" onBlur={e=>{setLastName(e.target.value)}}></input>
            <label>תאריך לידה</label>
            <input type="date"></input>
            <label>כתובת</label>
            <input pattern="\d[א-ת]{,2}"></input>
            <label>טלפון</label>
            <input pattern="\d{7,10}"></input>
            <label>מייל</label>
            <input type="email"></input>
            {/* <input type="email" value="@gmail.com"></input> */}

        </form>
    </>
}