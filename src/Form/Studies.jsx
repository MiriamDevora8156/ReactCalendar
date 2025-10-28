export const Studies = () => {
    return <>
        <h1>פרטי לימודים</h1>
        <form>
            <label>מגמה</label>
            <input pattern="\d[א-ת]{,2}"></input>
            <label>שכר לימוד שנתי</label>
            <input></input>
            <label>שנות לימוד</label>
            <input type="number" nim="0"></input>
        </form>
    </>
}