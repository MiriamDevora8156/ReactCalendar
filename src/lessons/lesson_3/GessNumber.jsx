export const Gess = () => {

const [num, getNum] = useState(Math.floor(Math.random()*999)+1)

function gess(){
    getNum(+event.target.value)
}

function countGesses(){
    
}

return<>
<input onBlur={(e) => getNum(+e.target.value)}></input>
{e>num && <h4>הכנס מספר קטן יותר</h4>}
{e<num && <h4>הכנס מספר גדול יותר</h4>}
{e>num && <h4>😊😁😜!!ניצחת</h4>}
</>
}