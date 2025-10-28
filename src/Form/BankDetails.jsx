export const BankDetails = () => {
    return <>
        <h1>פרטי בנק</h1>
        <form>
            <label>בעל חשבון</label>
            <input pattern="\d[א-ת]{,2}"></input>
            <span><b>מספר + שם בנק</b></span>
            <select>
                <option hidden selected>מספר + שם בנק</option>
                <option>פאגי 52</option>
                <option>ישראל 99</option>
                <option>פועלים 12</option>
                <option>מזרחי טפחות 20</option>
                <option>הדואר 09</option>
                <option>לאומי 10</option>
                <option>דיסקונט 11</option>
                <option>מרכנתיל 17</option>
            </select>
            <label>מספר סניף</label>
            <input></input>
            <label>מספר חשבון</label>
            <input></input>
        </form>
    </>
}