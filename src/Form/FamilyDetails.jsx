export const FamilyDetails = () => {
    return <>
        <h1>פרטי משפחה</h1>
        <form>
            <label>שם אב</label>
            <input pattern="\d[א-ת]{,2}"></input>
            <label>שם אם</label>
            <input pattern="\d[א-ת]{,2}"></input>
            <label>כמות הילדים</label>
            <input type="number" nim="0" max="25"></input>
            <label>כמות אחים מעל גיל 19</label>
            <input type="number" nim="0" max="15"></input>
        </form>
    </>
}