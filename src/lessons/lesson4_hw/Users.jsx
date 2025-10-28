// צרי קומפוננטה שמכילה מערך משתמשים (שם משתמש, אימייל, סיסמה)
// הקומפוננטה תכיל שתי פונקציות:
//  הוספת משתמש (תבדוק שלא קיים אימייל כזה במערך),
//  כניסה – בדיקה שהמשתמש קיים לפי אימייל וסיסמה.

export const Users = ({ name, mail, pass }) => {

    const arr = [
        { name: 'dbhgf', email: 'dfg', pass: '65432' },
        { name: 'dfhfg', email: 'bvc', pass: '546' },
        { name: 'cvn', email: 'yiu', pass: '890' },
        { name: 'rtu', email: 'wer', pass: '`123' },
        { name: 'kl;k', email: 'gfh', pass: '34325' },
        { name: 'asds', email: 'iou', pass: '56567' },
        { name: 'wer', email: ',ljh', pass: '534' },
    ]

    function enter() {
        for (let i = 0; i < arr.length; i++)
            if (arr[i].email == mail)
                if (arr[i].pass == pass)
                    return true
        return false
    }

    function login() {
        for (let i = 0; i < arr.length && arr[i].email != mail; i++);
        if (i == arr.length)
            arr.push({ name, mail, pass })
    }

    return <>

    </>
}
