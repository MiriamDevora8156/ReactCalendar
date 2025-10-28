
// העתיקי את הקומפוננטות של הבחירה
// צרי קומפוננטה אחד גלובלית שתתאים לבחירת עיר וגם לבחירת ארץ 
// (בכל טעינה נשלח לה את הערכים המתאימים לפי הצורך שלנו...)


export const Select = ({list,set,type}) => {
    return <>
    <h2>בחר {type}:</h2>
        <select onChange={(e)=>set(e.target.value)}>
            <option selected disabled>בחר {type}</option>
            {list.map((c,i)=><option key={i}>{c}</option>)}
        </select>
    </>
}
