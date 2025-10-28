
import { useState, useEffect } from "react";
import { Setting } from "./Setting";
import "./cssCalander.css";
import { Index } from "./Index";
import { AddEvent } from "./AddEvent";
import { Calander } from "./calander";
import swal from "sweetalert"

export const Main = () => {
    const [color, setColor] = useState();
    const [colorText, setColorText] = useState();
    const [name, setName] = useState();
    const [flag, setFlag] = useState(false);
    const [choose, setChoose] = useState();
    const [updateC, setUpdateC] = useState();

    const superBasicCalander = {//אוביקט- אחד המאפינים-מערך של חודשים
        Mounths: [
            {
                name: 'תשרי',
                Days: [
                    { name: "א", dayOfWeek: 3, Events: [{ type: "🍎", text: "ראש השנה" }] },
                    { name: "ב", dayOfWeek: 4, Events: [{ type: "🍎", text: "ראש השנה" }] },
                    { name: "ג", dayOfWeek: 5, Events: [{ type: "❌", text: "צום גדליה" }] },
                    { name: "ד", dayOfWeek: 6, Events: [] },
                    { name: "ה", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ו", dayOfWeek: 1, Events: [] },
                    { name: "ז", dayOfWeek: 2, Events: [] },
                    { name: "ח", dayOfWeek: 3, Events: [] },
                    { name: "ט", dayOfWeek: 4, Events: [{ type: "⏳", text: "ערב יום כיפור" }] },
                    { name: "י", dayOfWeek: 5, Events: [{ type: "✡️", text: "יום כיפור" }] },
                    { name: "יא", dayOfWeek: 6, Events: [] },
                    { name: "יב", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יג", dayOfWeek: 1, Events: [] },
                    { name: "יד", dayOfWeek: 2, Events: [{ type: "🎋", text: "ערב סוכות" }] },
                    { name: "טו", dayOfWeek: 3, Events: [{ type: "🎋", text: "סוכות" }] },
                    { name: "טז", dayOfWeek: 4, Events: [{ type: "🎋", text: "חוה\"מ סוכות" }] },
                    { name: "יז", dayOfWeek: 5, Events: [{ type: "🎋", text: "חוה\"מ סוכות" }] },
                    { name: "יח", dayOfWeek: 6, Events: [{ type: "🎋", text: "חוה\"מ סוכות" }] },
                    { name: "יט", dayOfWeek: 7, Events: [{ type: "🎋", text: "חוה\"מ סוכות" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כ", dayOfWeek: 1, Events: [{ type: "🎋", text: "סיום חוה\"מ" }] },
                    { name: "כא", dayOfWeek: 2, Events: [{ type: "🌀", text: "הושענא רבה" }] },
                    { name: "כב", dayOfWeek: 3, Events: [{ type: "📖", text: "שמחת תורה-שמיני עצרת" }] },
                    { name: "כג", dayOfWeek: 4, Events: [{ type: "⛔", text: "אסרו חג" }] },
                    { name: "כד", dayOfWeek: 5, Events: [] },
                    { name: "כה", dayOfWeek: 6, Events: [] },
                    { name: "כו", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כז", dayOfWeek: 1, Events: [] },
                    { name: "כח", dayOfWeek: 2, Events: [] },
                    { name: "כט", dayOfWeek: 3, Events: [] },
                    { name: "ל", dayOfWeek: 4, Events: [{ type: "🌙", text: "ראש חודש" }] }
                ]
            },


            {
                name: 'חשוון',
                Days: [
                    { name: "א", dayOfWeek: 5, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 6, Events: [] },
                    { name: "ג", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ד", dayOfWeek: 1, Events: [] },
                    { name: "ה", dayOfWeek: 2, Events: [] },
                    { name: "ו", dayOfWeek: 3, Events: [] },
                    { name: "ז", dayOfWeek: 4, Events: [{ type: "☔", text: "מתחילים לבקש על הגשם" }] },
                    { name: "ח", dayOfWeek: 5, Events: [] },
                    { name: "ט", dayOfWeek: 6, Events: [] },
                    { name: "י", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יא", dayOfWeek: 1, Events: [] },
                    { name: "יב", dayOfWeek: 2, Events: [] },
                    { name: "יג", dayOfWeek: 3, Events: [] },
                    { name: "יד", dayOfWeek: 4, Events: [] },
                    { name: "טו", dayOfWeek: 5, Events: [] },
                    { name: "טז", dayOfWeek: 6, Events: [] },
                    { name: "יז", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יח", dayOfWeek: 1, Events: [] },
                    { name: "יט", dayOfWeek: 2, Events: [] },
                    { name: "כ", dayOfWeek: 3, Events: [] },
                    { name: "כא", dayOfWeek: 4, Events: [] },
                    { name: "כב", dayOfWeek: 5, Events: [] },
                    { name: "כג", dayOfWeek: 6, Events: [] },
                    { name: "כד", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כה", dayOfWeek: 1, Events: [] },
                    { name: "כו", dayOfWeek: 2, Events: [] },
                    { name: "כז", dayOfWeek: 3, Events: [] },
                    { name: "כח", dayOfWeek: 4, Events: [] },
                    { name: "כט", dayOfWeek: 5, Events: [] },
                ]
            }, {
                name: 'כסלו',
                Days: [
                    { name: "א", dayOfWeek: 6, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ג", dayOfWeek: 1, Events: [] },
                    { name: "ד", dayOfWeek: 2, Events: [] },
                    { name: "ה", dayOfWeek: 3, Events: [] },
                    { name: "ו", dayOfWeek: 4, Events: [] },
                    { name: "ז", dayOfWeek: 5, Events: [] },
                    { name: "ח", dayOfWeek: 6, Events: [] },
                    { name: "ט", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "י", dayOfWeek: 1, Events: [] },
                    { name: "יא", dayOfWeek: 2, Events: [] },
                    { name: "יב", dayOfWeek: 3, Events: [] },
                    { name: "יג", dayOfWeek: 4, Events: [] },
                    { name: "יד", dayOfWeek: 5, Events: [] },
                    { name: "טו", dayOfWeek: 6, Events: [] },
                    { name: "טז", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יז", dayOfWeek: 1, Events: [] },
                    { name: "יח", dayOfWeek: 2, Events: [] },
                    { name: "יט", dayOfWeek: 3, Events: [] },
                    { name: "כ", dayOfWeek: 4, Events: [] },
                    { name: "כא", dayOfWeek: 5, Events: [] },
                    { name: "כב", dayOfWeek: 6, Events: [] },
                    { name: "כג", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כד", dayOfWeek: 1, Events: [] },
                    { name: "כה", dayOfWeek: 2, Events: [{ type: "🕎", text: "חנוכה - נר ראשון" }] },
                    { name: "כו", dayOfWeek: 3, Events: [{ type: "🕎", text: "חנוכה - נר שני" }] },
                    { name: "כז", dayOfWeek: 4, Events: [{ type: "🕎", text: "חנוכה - נר שלישי" }] },
                    { name: "כח", dayOfWeek: 5, Events: [{ type: "🕎", text: "חנוכה - נר רביעי" }] },
                    { name: "כט", dayOfWeek: 6, Events: [{ type: "🕎", text: "חנוכה - נר חמישי" }] },
                    { name: "ל", dayOfWeek: 7, Events: [{ type: "🕎", text: "חנוכה - נר שישי" }, { type: "🌙", text: "ראש חודש" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                ]
            },


            {
                name: 'טבת',
                Days: [
                    { name: "א", dayOfWeek: 1, Events: [{ type: "🕎", text: " חנוכה - נר שביעי" }, { type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 2, Events: [{ type: "🕎", text: "חנוכה - זאת חנוכה" }] },
                    { name: "ג", dayOfWeek: 3, Events: [] },
                    { name: "ד", dayOfWeek: 4, Events: [] },
                    { name: "ה", dayOfWeek: 5, Events: [] },
                    { name: "ו", dayOfWeek: 6, Events: [] },
                    { name: "ז", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ח", dayOfWeek: 1, Events: [] },
                    { name: "ט", dayOfWeek: 2, Events: [] },
                    { name: "י", dayOfWeek: 1, Events: [{ type: "❌", text: "צום עשרה בטבת " }] },
                    { name: "יא", dayOfWeek: 4, Events: [] },
                    { name: "יב", dayOfWeek: 5, Events: [] },
                    { name: "יג", dayOfWeek: 6, Events: [] },
                    { name: "יד", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "טו", dayOfWeek: 1, Events: [] },
                    { name: "טז", dayOfWeek: 2, Events: [] },
                    { name: "יז", dayOfWeek: 3, Events: [] },
                    { name: "יח", dayOfWeek: 4, Events: [] },
                    { name: "יט", dayOfWeek: 5, Events: [] },
                    { name: "כ", dayOfWeek: 6, Events: [] },
                    { name: "כא", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כב", dayOfWeek: 1, Events: [] },
                    { name: "כג", dayOfWeek: 2, Events: [] },
                    { name: "כד", dayOfWeek: 3, Events: [] },
                    { name: "כה", dayOfWeek: 4, Events: [] },
                    { name: "כו", dayOfWeek: 5, Events: [] },
                    { name: "כז", dayOfWeek: 6, Events: [] },
                    { name: "כח", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כט", dayOfWeek: 1, Events: [] }
                ]
            }, {
                name: 'שבט',
                Days: [
                    { name: "א", dayOfWeek: 2, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 3, Events: [] },
                    { name: "ג", dayOfWeek: 4, Events: [] },
                    { name: "ד", dayOfWeek: 5, Events: [] },
                    { name: "ה", dayOfWeek: 6, Events: [] },
                    { name: "ו", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ז", dayOfWeek: 1, Events: [] },
                    { name: "ח", dayOfWeek: 2, Events: [] },
                    { name: "ט", dayOfWeek: 3, Events: [] },
                    { name: "י", dayOfWeek: 4, Events: [] },
                    { name: "יא", dayOfWeek: 5, Events: [] },
                    { name: "יב", dayOfWeek: 6, Events: [] },
                    { name: "יג", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יד", dayOfWeek: 1, Events: [] },
                    { name: "טו", dayOfWeek: 2, Events: [{ type: "🌳", text: "טו בשבט" }] },
                    { name: "טז", dayOfWeek: 3, Events: [] },
                    { name: "יז", dayOfWeek: 4, Events: [] },
                    { name: "יח", dayOfWeek: 5, Events: [] },
                    { name: "יט", dayOfWeek: 6, Events: [] },
                    { name: "כ", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כא", dayOfWeek: 1, Events: [] },
                    { name: "כב", dayOfWeek: 2, Events: [] },
                    { name: "כג", dayOfWeek: 3, Events: [] },
                    { name: "כד", dayOfWeek: 4, Events: [] },
                    { name: "כה", dayOfWeek: 5, Events: [] },
                    { name: "כו", dayOfWeek: 6, Events: [] },
                    { name: "כז", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כח", dayOfWeek: 1, Events: [] },
                    { name: "כט", dayOfWeek: 2, Events: [] },
                    { name: "ל", dayOfWeek: 3, Events: [{ type: "🌙", text: "ראש חודש" }] },
                ]
            },


            {
                name: 'אדר',
                Days: [
                    { name: "א", dayOfWeek: 4, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 5, Events: [] },
                    { name: "ג", dayOfWeek: 6, Events: [] },
                    { name: "ד", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ה", dayOfWeek: 1, Events: [] },
                    { name: "ו", dayOfWeek: 2, Events: [] },
                    { name: "ז", dayOfWeek: 3, Events: [] },
                    { name: "ח", dayOfWeek: 4, Events: [] },
                    { name: "ט", dayOfWeek: 5, Events: [] },
                    { name: "י", dayOfWeek: 6, Events: [] },
                    { name: "יא", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יב", dayOfWeek: 1, Events: [] },
                    { name: "יג", dayOfWeek: 2, Events: [] },
                    { name: "יד", dayOfWeek: 3, Events: [{ type: "🎭", text: "פורים" }] },
                    { name: "טו", dayOfWeek: 4, Events: [{ type: "🎭", text: "שושן פורים" }] },
                    { name: "טז", dayOfWeek: 5, Events: [] },
                    { name: "יז", dayOfWeek: 6, Events: [] },
                    { name: "יח", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יט", dayOfWeek: 1, Events: [] },
                    { name: "כ", dayOfWeek: 2, Events: [] },
                    { name: "כא", dayOfWeek: 3, Events: [] },
                    { name: "כב", dayOfWeek: 4, Events: [] },
                    { name: "כג", dayOfWeek: 5, Events: [] },
                    { name: "כד", dayOfWeek: 6, Events: [] },
                    { name: "כה", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כו", dayOfWeek: 1, Events: [] },
                    { name: "כז", dayOfWeek: 2, Events: [] },
                    { name: "כח", dayOfWeek: 3, Events: [] },
                    { name: "כט", dayOfWeek: 4, Events: [] }
                ]
            }, {
                name: 'ניסן',
                Days: [
                    { name: "א", dayOfWeek: 5, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 6, Events: [] },
                    { name: "ג", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ד", dayOfWeek: 1, Events: [] },
                    { name: "ה", dayOfWeek: 2, Events: [] },
                    { name: "ו", dayOfWeek: 3, Events: [] },
                    { name: "ז", dayOfWeek: 4, Events: [] },
                    { name: "ח", dayOfWeek: 5, Events: [] },
                    { name: "ט", dayOfWeek: 6, Events: [] },
                    { name: "י", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יא", dayOfWeek: 1, Events: [] },
                    { name: "יב", dayOfWeek: 2, Events: [] },
                    { name: "יג", dayOfWeek: 3, Events: [] },
                    { name: "יד", dayOfWeek: 4, Events: [{ type: "🧹", text: "ערב פסח" }] },
                    { name: "טו", dayOfWeek: 5, Events: [{ type: "🌙", text: "ליל הסדר" }] },
                    { name: "טז", dayOfWeek: 6, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "א בעומר" }] },
                    { name: "יז", dayOfWeek: 7, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "ב בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יח", dayOfWeek: 1, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "ג בעומר" }] },
                    { name: "יט", dayOfWeek: 2, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "ד בעומר" }] },
                    { name: "כ", dayOfWeek: 3, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "ה בעומר" }] },
                    { name: "כא", dayOfWeek: 4, Events: [{ type: "🌸", text: "שביעי של פסח" }, { type: "🌾", text: "ו בעומר" }] },
                    { name: "כב", dayOfWeek: 5, Events: [{ type: "⛔", text: "אסרו חג" }, { type: "🌾", text: "ז בעומר" }] },
                    { name: "כג", dayOfWeek: 6, Events: [{ type: "🌾", text: "ח בעומר" }] },
                    { name: "כד", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }, { type: "🌾", text: "ט בעומר" }] },
                    { name: "כה", dayOfWeek: 1, Events: [{ type: "🌾", text: "י בעומר" }] },
                    { name: "כו", dayOfWeek: 2, Events: [{ type: "🌾", text: "יא בעומר" }] },
                    { name: "כז", dayOfWeek: 3, Events: [{ type: "🌾", text: "יב בעומר" }] },
                    { name: "כח", dayOfWeek: 4, Events: [{ type: "🌾", text: "יג בעומר" }] },
                    { name: "כט", dayOfWeek: 5, Events: [{ type: "🌾", text: "יד בעומר" }] },
                    { name: "ל", dayOfWeek: 6, Events: [{ type: "🌙", text: "ראש חודש" }, { type: "🌾", text: "טו בעומר" }] }
                ]
            },


            {
                name: 'אייר',
                Days: [
                    { name: "א", dayOfWeek: 7, Events: [{ type: "🌙", text: "ראש חודש" }, { type: "🌾", text: "טז בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ב", dayOfWeek: 1, Events: [{ type: "🌾", text: "יז בעומר" }] },
                    { name: "ג", dayOfWeek: 2, Events: [{ type: "🌾", text: "יח בעומר" }] },
                    { name: "ד", dayOfWeek: 3, Events: [{ type: "🌾", text: "יט בעומר" }] },
                    { name: "ה", dayOfWeek: 4, Events: [{ type: "🏳️", text: "ה' באייר - יום העצמאות " }, { type: "🌾", text: "כ בעומר" }] },
                    { name: "ו", dayOfWeek: 5, Events: [{ type: "🌾", text: "כא בעומר" }] },
                    { name: "ז", dayOfWeek: 6, Events: [{ type: "🌾", text: "כב בעומר" }] },
                    { name: "ח", dayOfWeek: 7, Events: [{ type: "🌾", text: "כג בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ט", dayOfWeek: 1, Events: [{ type: "🌾", text: "כד בעומר" }] },
                    { name: "י", dayOfWeek: 2, Events: [{ type: "🌾", text: "כה בעומר" }] },
                    { name: "יא", dayOfWeek: 3, Events: [{ type: "🌾", text: "כו בעומר" }] },
                    { name: "יב", dayOfWeek: 4, Events: [{ type: "🌾", text: "כז בעומר" }] },
                    { name: "יג", dayOfWeek: 5, Events: [{ type: "🌾", text: "כח בעומר" }] },
                    { name: "יד", dayOfWeek: 6, Events: [{ type: "🌾", text: "כט בעומר" }, { type: "🌾", text: "פסח שני" }] },
                    { name: "טו", dayOfWeek: 7, Events: [{ type: "🌾", text: "ל בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "טז", dayOfWeek: 1, Events: [{ type: "🌾", text: "לא בעומר" }] },
                    { name: "יז", dayOfWeek: 2, Events: [{ type: "🌾", text: "לב בעומר" }] },
                    { name: "יח", dayOfWeek: 3, Events: [{ type: "🌾", text: "לג בעומר" }, { type: "🔥", text: "לג בעומר " }] },
                    { name: "יט", dayOfWeek: 4, Events: [{ type: "🌾", text: "לד בעומר" }] },
                    { name: "כ", dayOfWeek: 5, Events: [{ type: "🌾", text: "לה בעומר" }] },
                    { name: "כא", dayOfWeek: 6, Events: [{ type: "🌾", text: "לו בעומר" }] },
                    { name: "כב", dayOfWeek: 7, Events: [{ type: "🌾", text: "לז בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כג", dayOfWeek: 1, Events: [{ type: "🌾", text: "לח בעומר" }] },
                    { name: "כד", dayOfWeek: 2, Events: [{ type: "🌾", text: "לט בעומר" }] },
                    { name: "כה", dayOfWeek: 3, Events: [{ type: "🌾", text: "מ בעומר" }] },
                    { name: "כו", dayOfWeek: 4, Events: [{ type: "🌾", text: "מא בעומר" }] },
                    { name: "כז", dayOfWeek: 5, Events: [{ type: "🌾", text: "מב בעומר" }] },
                    { name: "כח", dayOfWeek: 6, Events: [{ type: "🌾", text: "מג בעומר" }] },
                    { name: "כט", dayOfWeek: 7, Events: [{ type: "🌾", text: "מד בעומר" }, { type: " 🕯️🕯️", text: "שבת מברכים" }] }
                ]
            }, {
                name: 'סיוון',
                Days: [
                    { name: "א", dayOfWeek: 1, Events: [{ type: "🌾", text: "מה בעומר" }, { type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 2, Events: [{ type: "🌾", text: "מו בעומר" }] },
                    { name: "ג", dayOfWeek: 3, Events: [{ type: "🌾", text: "מז בעומר" }] },
                    { name: "ד", dayOfWeek: 4, Events: [{ type: "🌾", text: "מח בעומר" }] },
                    { name: "ה", dayOfWeek: 5, Events: [{ type: "🌾", text: "מט בעומר" }] },
                    { name: "ו", dayOfWeek: 6, Events: [{ type: "📜", text: "שבועות" }] },
                    { name: "ז", dayOfWeek: 7, Events: [{ type: "⛔", text: "אסרו חג" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ח", dayOfWeek: 1, Events: [] },
                    { name: "ט", dayOfWeek: 2, Events: [] },
                    { name: "י", dayOfWeek: 3, Events: [] },
                    { name: "יא", dayOfWeek: 4, Events: [] },
                    { name: "יב", dayOfWeek: 5, Events: [] },
                    { name: "יג", dayOfWeek: 6, Events: [] },
                    { name: "יד", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "טו", dayOfWeek: 1, Events: [] },
                    { name: "טז", dayOfWeek: 2, Events: [] },
                    { name: "יז", dayOfWeek: 3, Events: [] },
                    { name: "יח", dayOfWeek: 4, Events: [] },
                    { name: "יט", dayOfWeek: 5, Events: [] },
                    { name: "כ", dayOfWeek: 6, Events: [] },
                    { name: "כא", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כב", dayOfWeek: 1, Events: [] },
                    { name: "כג", dayOfWeek: 2, Events: [] },
                    { name: "כד", dayOfWeek: 3, Events: [] },
                    { name: "כה", dayOfWeek: 4, Events: [] },
                    { name: "כו", dayOfWeek: 5, Events: [] },
                    { name: "כז", dayOfWeek: 6, Events: [] },
                    { name: "כח", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כט", dayOfWeek: 1, Events: [] },
                    { name: "ל", dayOfWeek: 2, Events: [{ type: "🌙", text: "ראש חודש" }] }
                ]
            },


            {
                name: 'תמוז',
                Days: [
                    { name: "א", dayOfWeek: 3, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 4, Events: [] },
                    { name: "ג", dayOfWeek: 5, Events: [] },
                    { name: "ד", dayOfWeek: 6, Events: [] },
                    { name: "ה", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ו", dayOfWeek: 1, Events: [] },
                    { name: "ז", dayOfWeek: 2, Events: [] },
                    { name: "ח", dayOfWeek: 3, Events: [] },
                    { name: "ט", dayOfWeek: 4, Events: [] },
                    { name: "י", dayOfWeek: 5, Events: [] },
                    { name: "יא", dayOfWeek: 6, Events: [] },
                    { name: "יב", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יג", dayOfWeek: 1, Events: [] },
                    { name: "יד", dayOfWeek: 2, Events: [] },
                    { name: "טו", dayOfWeek: 3, Events: [] },
                    { name: "טז", dayOfWeek: 4, Events: [] },
                    { name: "יז", dayOfWeek: 5, Events: [{ type: "❌", text: "צום יז בתמוז" }] },
                    { name: "יח", dayOfWeek: 6, Events: [] },
                    { name: "יט", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כ", dayOfWeek: 1, Events: [] },
                    { name: "כא", dayOfWeek: 2, Events: [] },
                    { name: "כב", dayOfWeek: 3, Events: [] },
                    { name: "כג", dayOfWeek: 4, Events: [] },
                    { name: "כד", dayOfWeek: 5, Events: [] },
                    { name: "כה", dayOfWeek: 6, Events: [] },
                    { name: "כו", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כז", dayOfWeek: 1, Events: [] },
                    { name: "כח", dayOfWeek: 2, Events: [] },
                    { name: "כט", dayOfWeek: 3, Events: [] }
                ]
            },
            {
                name: 'אב',
                Days: [
                    { name: "א", dayOfWeek: 4, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 5, Events: [] },
                    { name: "ג", dayOfWeek: 6, Events: [] },
                    { name: "ד", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ה", dayOfWeek: 1, Events: [] },
                    { name: "ו", dayOfWeek: 2, Events: [] },
                    { name: "ז", dayOfWeek: 3, Events: [] },
                    { name: "ח", dayOfWeek: 4, Events: [] },
                    { name: "ט", dayOfWeek: 5, Events: [{ type: "❌", text: "תשעה באב" }] },
                    { name: "י", dayOfWeek: 6, Events: [] },
                    { name: "יא", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יב", dayOfWeek: 1, Events: [] },
                    { name: "יג", dayOfWeek: 2, Events: [] },
                    { name: "יד", dayOfWeek: 3, Events: [] },
                    { name: "טו", dayOfWeek: 4, Events: [] },
                    { name: "טז", dayOfWeek: 5, Events: [] },
                    { name: "יז", dayOfWeek: 6, Events: [] },
                    { name: "יח", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יט", dayOfWeek: 1, Events: [] },
                    { name: "כ", dayOfWeek: 2, Events: [] },
                    { name: "כא", dayOfWeek: 3, Events: [] },
                    { name: "כב", dayOfWeek: 4, Events: [] },
                    { name: "כג", dayOfWeek: 5, Events: [] },
                    { name: "כד", dayOfWeek: 6, Events: [] },
                    { name: "כה", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כו", dayOfWeek: 1, Events: [] },
                    { name: "כז", dayOfWeek: 2, Events: [] },
                    { name: "כח", dayOfWeek: 3, Events: [] },
                    { name: "כט", dayOfWeek: 4, Events: [] },
                    { name: "ל", dayOfWeek: 5, Events: [{ type: "🌙", text: "ראש חודש" }] }
                ]
            },

            {
                name: 'אלול',
                Days: [
                    { name: "א", dayOfWeek: 6, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ג", dayOfWeek: 1, Events: [] },
                    { name: "ד", dayOfWeek: 2, Events: [] },
                    { name: "ה", dayOfWeek: 3, Events: [] },
                    { name: "ו", dayOfWeek: 4, Events: [] },
                    { name: "ז", dayOfWeek: 5, Events: [] },
                    { name: "ח", dayOfWeek: 6, Events: [] },
                    { name: "ט", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "י", dayOfWeek: 1, Events: [] },
                    { name: "יא", dayOfWeek: 2, Events: [] },
                    { name: "יב", dayOfWeek: 3, Events: [] },
                    { name: "יג", dayOfWeek: 4, Events: [] },
                    { name: "יד", dayOfWeek: 5, Events: [] },
                    { name: "טו", dayOfWeek: 6, Events: [] },
                    { name: "טז", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יז", dayOfWeek: 1, Events: [] },
                    { name: "יח", dayOfWeek: 2, Events: [] },
                    { name: "יט", dayOfWeek: 3, Events: [] },
                    { name: "כ", dayOfWeek: 4, Events: [] },
                    { name: "כא", dayOfWeek: 5, Events: [] },
                    { name: "כב", dayOfWeek: 6, Events: [] },
                    { name: "כג", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כד", dayOfWeek: 1, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כה", dayOfWeek: 2, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כו", dayOfWeek: 3, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כז", dayOfWeek: 4, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כח", dayOfWeek: 5, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כט", dayOfWeek: 6, Events: [{ type: "📯", text: "סליחות" }] }
                ]
            },
        ]
    }

    const [basicCalender, setBasicCalender] = useState({//אוביקט- אחד המאפינים-מערך של חודשים
        Mounths: [
            {
                name: 'תשרי',
                Days: [
                    { name: "א", dayOfWeek: 3, Events: [{ type: "🍎", text: "ראש השנה" }] },
                    { name: "ב", dayOfWeek: 4, Events: [{ type: "🍎", text: "ראש השנה" }] },
                    { name: "ג", dayOfWeek: 5, Events: [{ type: "❌", text: "צום גדליה" }] },
                    { name: "ד", dayOfWeek: 6, Events: [] },
                    { name: "ה", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ו", dayOfWeek: 1, Events: [] },
                    { name: "ז", dayOfWeek: 2, Events: [] },
                    { name: "ח", dayOfWeek: 3, Events: [] },
                    { name: "ט", dayOfWeek: 4, Events: [{ type: "⏳", text: "ערב יום כיפור" }] },
                    { name: "י", dayOfWeek: 5, Events: [{ type: "✡️", text: "יום כיפור" }] },
                    { name: "יא", dayOfWeek: 6, Events: [] },
                    { name: "יב", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יג", dayOfWeek: 1, Events: [] },
                    { name: "יד", dayOfWeek: 2, Events: [{ type: "🎋", text: "ערב סוכות" }] },
                    { name: "טו", dayOfWeek: 3, Events: [{ type: "🎋", text: "סוכות" }] },
                    { name: "טז", dayOfWeek: 4, Events: [{ type: "🎋", text: "חוה\"מ סוכות" }] },
                    { name: "יז", dayOfWeek: 5, Events: [{ type: "🎋", text: "חוה\"מ סוכות" }] },
                    { name: "יח", dayOfWeek: 6, Events: [{ type: "🎋", text: "חוה\"מ סוכות" }] },
                    { name: "יט", dayOfWeek: 7, Events: [{ type: "🎋", text: "חוה\"מ סוכות" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כ", dayOfWeek: 1, Events: [{ type: "🎋", text: "סיום חוה\"מ" }] },
                    { name: "כא", dayOfWeek: 2, Events: [{ type: "🌀", text: "הושענא רבה" }] },
                    { name: "כב", dayOfWeek: 3, Events: [{ type: "📖", text: "שמחת תורה-שמיני עצרת" }] },
                    { name: "כג", dayOfWeek: 4, Events: [{ type: "⛔", text: "אסרו חג" }] },
                    { name: "כד", dayOfWeek: 5, Events: [] },
                    { name: "כה", dayOfWeek: 6, Events: [] },
                    { name: "כו", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כז", dayOfWeek: 1, Events: [] },
                    { name: "כח", dayOfWeek: 2, Events: [] },
                    { name: "כט", dayOfWeek: 3, Events: [] },
                    { name: "ל", dayOfWeek: 4, Events: [{ type: "🌙", text: "ראש חודש" }] }
                ]
            },


            {
                name: 'חשוון',
                Days: [
                    { name: "א", dayOfWeek: 5, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 6, Events: [] },
                    { name: "ג", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ד", dayOfWeek: 1, Events: [] },
                    { name: "ה", dayOfWeek: 2, Events: [] },
                    { name: "ו", dayOfWeek: 3, Events: [] },
                    { name: "ז", dayOfWeek: 4, Events: [{ type: "☔", text: "מתחילים לבקש על הגשם" }] },
                    { name: "ח", dayOfWeek: 5, Events: [] },
                    { name: "ט", dayOfWeek: 6, Events: [] },
                    { name: "י", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יא", dayOfWeek: 1, Events: [] },
                    { name: "יב", dayOfWeek: 2, Events: [] },
                    { name: "יג", dayOfWeek: 3, Events: [] },
                    { name: "יד", dayOfWeek: 4, Events: [] },
                    { name: "טו", dayOfWeek: 5, Events: [] },
                    { name: "טז", dayOfWeek: 6, Events: [] },
                    { name: "יז", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יח", dayOfWeek: 1, Events: [] },
                    { name: "יט", dayOfWeek: 2, Events: [] },
                    { name: "כ", dayOfWeek: 3, Events: [] },
                    { name: "כא", dayOfWeek: 4, Events: [] },
                    { name: "כב", dayOfWeek: 5, Events: [] },
                    { name: "כג", dayOfWeek: 6, Events: [] },
                    { name: "כד", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כה", dayOfWeek: 1, Events: [] },
                    { name: "כו", dayOfWeek: 2, Events: [] },
                    { name: "כז", dayOfWeek: 3, Events: [] },
                    { name: "כח", dayOfWeek: 4, Events: [] },
                    { name: "כט", dayOfWeek: 5, Events: [] },
                ]
            }, {
                name: 'כסלו',
                Days: [
                    { name: "א", dayOfWeek: 6, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ג", dayOfWeek: 1, Events: [] },
                    { name: "ד", dayOfWeek: 2, Events: [] },
                    { name: "ה", dayOfWeek: 3, Events: [] },
                    { name: "ו", dayOfWeek: 4, Events: [] },
                    { name: "ז", dayOfWeek: 5, Events: [] },
                    { name: "ח", dayOfWeek: 6, Events: [] },
                    { name: "ט", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "י", dayOfWeek: 1, Events: [] },
                    { name: "יא", dayOfWeek: 2, Events: [] },
                    { name: "יב", dayOfWeek: 3, Events: [] },
                    { name: "יג", dayOfWeek: 4, Events: [] },
                    { name: "יד", dayOfWeek: 5, Events: [] },
                    { name: "טו", dayOfWeek: 6, Events: [] },
                    { name: "טז", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יז", dayOfWeek: 1, Events: [] },
                    { name: "יח", dayOfWeek: 2, Events: [] },
                    { name: "יט", dayOfWeek: 3, Events: [] },
                    { name: "כ", dayOfWeek: 4, Events: [] },
                    { name: "כא", dayOfWeek: 5, Events: [] },
                    { name: "כב", dayOfWeek: 6, Events: [] },
                    { name: "כג", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כד", dayOfWeek: 1, Events: [] },
                    { name: "כה", dayOfWeek: 2, Events: [{ type: "🕎", text: "חנוכה - נר ראשון" }] },
                    { name: "כו", dayOfWeek: 3, Events: [{ type: "🕎", text: "חנוכה - נר שני" }] },
                    { name: "כז", dayOfWeek: 4, Events: [{ type: "🕎", text: "חנוכה - נר שלישי" }] },
                    { name: "כח", dayOfWeek: 5, Events: [{ type: "🕎", text: "חנוכה - נר רביעי" }] },
                    { name: "כט", dayOfWeek: 6, Events: [{ type: "🕎", text: "חנוכה - נר חמישי" }] },
                    { name: "ל", dayOfWeek: 7, Events: [{ type: "🕎", text: "חנוכה - נר שישי" }, { type: "🌙", text: "ראש חודש" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                ]
            },


            {
                name: 'טבת',
                Days: [
                    { name: "א", dayOfWeek: 1, Events: [{ type: "🕎", text: " חנוכה - נר שביעי" }, { type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 2, Events: [{ type: "🕎", text: "חנוכה - זאת חנוכה" }] },
                    { name: "ג", dayOfWeek: 3, Events: [] },
                    { name: "ד", dayOfWeek: 4, Events: [] },
                    { name: "ה", dayOfWeek: 5, Events: [] },
                    { name: "ו", dayOfWeek: 6, Events: [] },
                    { name: "ז", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ח", dayOfWeek: 1, Events: [] },
                    { name: "ט", dayOfWeek: 2, Events: [] },
                    { name: "י", dayOfWeek: 1, Events: [{ type: "❌", text: "צום עשרה בטבת " }] },
                    { name: "יא", dayOfWeek: 4, Events: [] },
                    { name: "יב", dayOfWeek: 5, Events: [] },
                    { name: "יג", dayOfWeek: 6, Events: [] },
                    { name: "יד", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "טו", dayOfWeek: 1, Events: [] },
                    { name: "טז", dayOfWeek: 2, Events: [] },
                    { name: "יז", dayOfWeek: 3, Events: [] },
                    { name: "יח", dayOfWeek: 4, Events: [] },
                    { name: "יט", dayOfWeek: 5, Events: [] },
                    { name: "כ", dayOfWeek: 6, Events: [] },
                    { name: "כא", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כב", dayOfWeek: 1, Events: [] },
                    { name: "כג", dayOfWeek: 2, Events: [] },
                    { name: "כד", dayOfWeek: 3, Events: [] },
                    { name: "כה", dayOfWeek: 4, Events: [] },
                    { name: "כו", dayOfWeek: 5, Events: [] },
                    { name: "כז", dayOfWeek: 6, Events: [] },
                    { name: "כח", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כט", dayOfWeek: 1, Events: [] }
                ]
            }, {
                name: 'שבט',
                Days: [
                    { name: "א", dayOfWeek: 2, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 3, Events: [] },
                    { name: "ג", dayOfWeek: 4, Events: [] },
                    { name: "ד", dayOfWeek: 5, Events: [] },
                    { name: "ה", dayOfWeek: 6, Events: [] },
                    { name: "ו", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ז", dayOfWeek: 1, Events: [] },
                    { name: "ח", dayOfWeek: 2, Events: [] },
                    { name: "ט", dayOfWeek: 3, Events: [] },
                    { name: "י", dayOfWeek: 4, Events: [] },
                    { name: "יא", dayOfWeek: 5, Events: [] },
                    { name: "יב", dayOfWeek: 6, Events: [] },
                    { name: "יג", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יד", dayOfWeek: 1, Events: [] },
                    { name: "טו", dayOfWeek: 2, Events: [{ type: "🌳", text: "טו בשבט" }] },
                    { name: "טז", dayOfWeek: 3, Events: [] },
                    { name: "יז", dayOfWeek: 4, Events: [] },
                    { name: "יח", dayOfWeek: 5, Events: [] },
                    { name: "יט", dayOfWeek: 6, Events: [] },
                    { name: "כ", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כא", dayOfWeek: 1, Events: [] },
                    { name: "כב", dayOfWeek: 2, Events: [] },
                    { name: "כג", dayOfWeek: 3, Events: [] },
                    { name: "כד", dayOfWeek: 4, Events: [] },
                    { name: "כה", dayOfWeek: 5, Events: [] },
                    { name: "כו", dayOfWeek: 6, Events: [] },
                    { name: "כז", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כח", dayOfWeek: 1, Events: [] },
                    { name: "כט", dayOfWeek: 2, Events: [] },
                    { name: "ל", dayOfWeek: 3, Events: [{ type: "🌙", text: "ראש חודש" }] },
                ]
            },


            {
                name: 'אדר',
                Days: [
                    { name: "א", dayOfWeek: 4, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 5, Events: [] },
                    { name: "ג", dayOfWeek: 6, Events: [] },
                    { name: "ד", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ה", dayOfWeek: 1, Events: [] },
                    { name: "ו", dayOfWeek: 2, Events: [] },
                    { name: "ז", dayOfWeek: 3, Events: [] },
                    { name: "ח", dayOfWeek: 4, Events: [] },
                    { name: "ט", dayOfWeek: 5, Events: [] },
                    { name: "י", dayOfWeek: 6, Events: [] },
                    { name: "יא", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יב", dayOfWeek: 1, Events: [] },
                    { name: "יג", dayOfWeek: 2, Events: [] },
                    { name: "יד", dayOfWeek: 3, Events: [{ type: "🎭", text: "פורים" }] },
                    { name: "טו", dayOfWeek: 4, Events: [{ type: "🎭", text: "שושן פורים" }] },
                    { name: "טז", dayOfWeek: 5, Events: [] },
                    { name: "יז", dayOfWeek: 6, Events: [] },
                    { name: "יח", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יט", dayOfWeek: 1, Events: [] },
                    { name: "כ", dayOfWeek: 2, Events: [] },
                    { name: "כא", dayOfWeek: 3, Events: [] },
                    { name: "כב", dayOfWeek: 4, Events: [] },
                    { name: "כג", dayOfWeek: 5, Events: [] },
                    { name: "כד", dayOfWeek: 6, Events: [] },
                    { name: "כה", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כו", dayOfWeek: 1, Events: [] },
                    { name: "כז", dayOfWeek: 2, Events: [] },
                    { name: "כח", dayOfWeek: 3, Events: [] },
                    { name: "כט", dayOfWeek: 4, Events: [] }
                ]
            }, {
                name: 'ניסן',
                Days: [
                    { name: "א", dayOfWeek: 5, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 6, Events: [] },
                    { name: "ג", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ד", dayOfWeek: 1, Events: [] },
                    { name: "ה", dayOfWeek: 2, Events: [] },
                    { name: "ו", dayOfWeek: 3, Events: [] },
                    { name: "ז", dayOfWeek: 4, Events: [] },
                    { name: "ח", dayOfWeek: 5, Events: [] },
                    { name: "ט", dayOfWeek: 6, Events: [] },
                    { name: "י", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יא", dayOfWeek: 1, Events: [] },
                    { name: "יב", dayOfWeek: 2, Events: [] },
                    { name: "יג", dayOfWeek: 3, Events: [] },
                    { name: "יד", dayOfWeek: 4, Events: [{ type: "🧹", text: "ערב פסח" }] },
                    { name: "טו", dayOfWeek: 5, Events: [{ type: "🌙", text: "ליל הסדר" }] },
                    { name: "טז", dayOfWeek: 6, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "א בעומר" }] },
                    { name: "יז", dayOfWeek: 7, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "ב בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יח", dayOfWeek: 1, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "ג בעומר" }] },
                    { name: "יט", dayOfWeek: 2, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "ד בעומר" }] },
                    { name: "כ", dayOfWeek: 3, Events: [{ type: "☀️", text: "חול המועד פסח" }, { type: "🌾", text: "ה בעומר" }] },
                    { name: "כא", dayOfWeek: 4, Events: [{ type: "🌸", text: "שביעי של פסח" }, { type: "🌾", text: "ו בעומר" }] },
                    { name: "כב", dayOfWeek: 5, Events: [{ type: "⛔", text: "אסרו חג" }, { type: "🌾", text: "ז בעומר" }] },
                    { name: "כג", dayOfWeek: 6, Events: [{ type: "🌾", text: "ח בעומר" }] },
                    { name: "כד", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }, { type: "🌾", text: "ט בעומר" }] },
                    { name: "כה", dayOfWeek: 1, Events: [{ type: "🌾", text: "י בעומר" }] },
                    { name: "כו", dayOfWeek: 2, Events: [{ type: "🌾", text: "יא בעומר" }] },
                    { name: "כז", dayOfWeek: 3, Events: [{ type: "🌾", text: "יב בעומר" }] },
                    { name: "כח", dayOfWeek: 4, Events: [{ type: "🌾", text: "יג בעומר" }] },
                    { name: "כט", dayOfWeek: 5, Events: [{ type: "🌾", text: "יד בעומר" }] },
                    { name: "ל", dayOfWeek: 6, Events: [{ type: "🌙", text: "ראש חודש" }, { type: "🌾", text: "טו בעומר" }] }
                ]
            },


            {
                name: 'אייר',
                Days: [
                    { name: "א", dayOfWeek: 7, Events: [{ type: "🌙", text: "ראש חודש" }, { type: "🌾", text: "טז בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ב", dayOfWeek: 1, Events: [{ type: "🌾", text: "יז בעומר" }] },
                    { name: "ג", dayOfWeek: 2, Events: [{ type: "🌾", text: "יח בעומר" }] },
                    { name: "ד", dayOfWeek: 3, Events: [{ type: "🌾", text: "יט בעומר" }] },
                    { name: "ה", dayOfWeek: 4, Events: [{ type: "🏳️", text: "ה' באייר - יום העצמאות " }, { type: "🌾", text: "כ בעומר" }] },
                    { name: "ו", dayOfWeek: 5, Events: [{ type: "🌾", text: "כא בעומר" }] },
                    { name: "ז", dayOfWeek: 6, Events: [{ type: "🌾", text: "כב בעומר" }] },
                    { name: "ח", dayOfWeek: 7, Events: [{ type: "🌾", text: "כג בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ט", dayOfWeek: 1, Events: [{ type: "🌾", text: "כד בעומר" }] },
                    { name: "י", dayOfWeek: 2, Events: [{ type: "🌾", text: "כה בעומר" }] },
                    { name: "יא", dayOfWeek: 3, Events: [{ type: "🌾", text: "כו בעומר" }] },
                    { name: "יב", dayOfWeek: 4, Events: [{ type: "🌾", text: "כז בעומר" }] },
                    { name: "יג", dayOfWeek: 5, Events: [{ type: "🌾", text: "כח בעומר" }] },
                    { name: "יד", dayOfWeek: 6, Events: [{ type: "🌾", text: "כט בעומר" }, { type: "🌾", text: "פסח שני" }] },
                    { name: "טו", dayOfWeek: 7, Events: [{ type: "🌾", text: "ל בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "טז", dayOfWeek: 1, Events: [{ type: "🌾", text: "לא בעומר" }] },
                    { name: "יז", dayOfWeek: 2, Events: [{ type: "🌾", text: "לב בעומר" }] },
                    { name: "יח", dayOfWeek: 3, Events: [{ type: "🌾", text: "לג בעומר" }, { type: "🔥", text: "לג בעומר " }] },
                    { name: "יט", dayOfWeek: 4, Events: [{ type: "🌾", text: "לד בעומר" }] },
                    { name: "כ", dayOfWeek: 5, Events: [{ type: "🌾", text: "לה בעומר" }] },
                    { name: "כא", dayOfWeek: 6, Events: [{ type: "🌾", text: "לו בעומר" }] },
                    { name: "כב", dayOfWeek: 7, Events: [{ type: "🌾", text: "לז בעומר" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כג", dayOfWeek: 1, Events: [{ type: "🌾", text: "לח בעומר" }] },
                    { name: "כד", dayOfWeek: 2, Events: [{ type: "🌾", text: "לט בעומר" }] },
                    { name: "כה", dayOfWeek: 3, Events: [{ type: "🌾", text: "מ בעומר" }] },
                    { name: "כו", dayOfWeek: 4, Events: [{ type: "🌾", text: "מא בעומר" }] },
                    { name: "כז", dayOfWeek: 5, Events: [{ type: "🌾", text: "מב בעומר" }] },
                    { name: "כח", dayOfWeek: 6, Events: [{ type: "🌾", text: "מג בעומר" }] },
                    { name: "כט", dayOfWeek: 7, Events: [{ type: "🌾", text: "מד בעומר" }, { type: " 🕯️🕯️", text: "שבת מברכים" }] }
                ]
            }, {
                name: 'סיוון',
                Days: [
                    { name: "א", dayOfWeek: 1, Events: [{ type: "🌾", text: "מה בעומר" }, { type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 2, Events: [{ type: "🌾", text: "מו בעומר" }] },
                    { name: "ג", dayOfWeek: 3, Events: [{ type: "🌾", text: "מז בעומר" }] },
                    { name: "ד", dayOfWeek: 4, Events: [{ type: "🌾", text: "מח בעומר" }] },
                    { name: "ה", dayOfWeek: 5, Events: [{ type: "🌾", text: "מט בעומר" }] },
                    { name: "ו", dayOfWeek: 6, Events: [{ type: "📜", text: "שבועות" }] },
                    { name: "ז", dayOfWeek: 7, Events: [{ type: "⛔", text: "אסרו חג" }, { type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ח", dayOfWeek: 1, Events: [] },
                    { name: "ט", dayOfWeek: 2, Events: [] },
                    { name: "י", dayOfWeek: 3, Events: [] },
                    { name: "יא", dayOfWeek: 4, Events: [] },
                    { name: "יב", dayOfWeek: 5, Events: [] },
                    { name: "יג", dayOfWeek: 6, Events: [] },
                    { name: "יד", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "טו", dayOfWeek: 1, Events: [] },
                    { name: "טז", dayOfWeek: 2, Events: [] },
                    { name: "יז", dayOfWeek: 3, Events: [] },
                    { name: "יח", dayOfWeek: 4, Events: [] },
                    { name: "יט", dayOfWeek: 5, Events: [] },
                    { name: "כ", dayOfWeek: 6, Events: [] },
                    { name: "כא", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כב", dayOfWeek: 1, Events: [] },
                    { name: "כג", dayOfWeek: 2, Events: [] },
                    { name: "כד", dayOfWeek: 3, Events: [] },
                    { name: "כה", dayOfWeek: 4, Events: [] },
                    { name: "כו", dayOfWeek: 5, Events: [] },
                    { name: "כז", dayOfWeek: 6, Events: [] },
                    { name: "כח", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כט", dayOfWeek: 1, Events: [] },
                    { name: "ל", dayOfWeek: 2, Events: [{ type: "🌙", text: "ראש חודש" }] }
                ]
            },


            {
                name: 'תמוז',
                Days: [
                    { name: "א", dayOfWeek: 3, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 4, Events: [] },
                    { name: "ג", dayOfWeek: 5, Events: [] },
                    { name: "ד", dayOfWeek: 6, Events: [] },
                    { name: "ה", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ו", dayOfWeek: 1, Events: [] },
                    { name: "ז", dayOfWeek: 2, Events: [] },
                    { name: "ח", dayOfWeek: 3, Events: [] },
                    { name: "ט", dayOfWeek: 4, Events: [] },
                    { name: "י", dayOfWeek: 5, Events: [] },
                    { name: "יא", dayOfWeek: 6, Events: [] },
                    { name: "יב", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יג", dayOfWeek: 1, Events: [] },
                    { name: "יד", dayOfWeek: 2, Events: [] },
                    { name: "טו", dayOfWeek: 3, Events: [] },
                    { name: "טז", dayOfWeek: 4, Events: [] },
                    { name: "יז", dayOfWeek: 5, Events: [{ type: "❌", text: "צום יז בתמוז" }] },
                    { name: "יח", dayOfWeek: 6, Events: [] },
                    { name: "יט", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "כ", dayOfWeek: 1, Events: [] },
                    { name: "כא", dayOfWeek: 2, Events: [] },
                    { name: "כב", dayOfWeek: 3, Events: [] },
                    { name: "כג", dayOfWeek: 4, Events: [] },
                    { name: "כד", dayOfWeek: 5, Events: [] },
                    { name: "כה", dayOfWeek: 6, Events: [] },
                    { name: "כו", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כז", dayOfWeek: 1, Events: [] },
                    { name: "כח", dayOfWeek: 2, Events: [] },
                    { name: "כט", dayOfWeek: 3, Events: [] }
                ]
            },
            {
                name: 'אב',
                Days: [
                    { name: "א", dayOfWeek: 4, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 5, Events: [] },
                    { name: "ג", dayOfWeek: 6, Events: [] },
                    { name: "ד", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ה", dayOfWeek: 1, Events: [] },
                    { name: "ו", dayOfWeek: 2, Events: [] },
                    { name: "ז", dayOfWeek: 3, Events: [] },
                    { name: "ח", dayOfWeek: 4, Events: [] },
                    { name: "ט", dayOfWeek: 5, Events: [{ type: "❌", text: "תשעה באב" }] },
                    { name: "י", dayOfWeek: 6, Events: [] },
                    { name: "יא", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יב", dayOfWeek: 1, Events: [] },
                    { name: "יג", dayOfWeek: 2, Events: [] },
                    { name: "יד", dayOfWeek: 3, Events: [] },
                    { name: "טו", dayOfWeek: 4, Events: [] },
                    { name: "טז", dayOfWeek: 5, Events: [] },
                    { name: "יז", dayOfWeek: 6, Events: [] },
                    { name: "יח", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יט", dayOfWeek: 1, Events: [] },
                    { name: "כ", dayOfWeek: 2, Events: [] },
                    { name: "כא", dayOfWeek: 3, Events: [] },
                    { name: "כב", dayOfWeek: 4, Events: [] },
                    { name: "כג", dayOfWeek: 5, Events: [] },
                    { name: "כד", dayOfWeek: 6, Events: [] },
                    { name: "כה", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כו", dayOfWeek: 1, Events: [] },
                    { name: "כז", dayOfWeek: 2, Events: [] },
                    { name: "כח", dayOfWeek: 3, Events: [] },
                    { name: "כט", dayOfWeek: 4, Events: [] },
                    { name: "ל", dayOfWeek: 5, Events: [{ type: "🌙", text: "ראש חודש" }] }
                ]
            },

            {
                name: 'אלול',
                Days: [
                    { name: "א", dayOfWeek: 6, Events: [{ type: "🌙", text: "ראש חודש" }] },
                    { name: "ב", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "ג", dayOfWeek: 1, Events: [] },
                    { name: "ד", dayOfWeek: 2, Events: [] },
                    { name: "ה", dayOfWeek: 3, Events: [] },
                    { name: "ו", dayOfWeek: 4, Events: [] },
                    { name: "ז", dayOfWeek: 5, Events: [] },
                    { name: "ח", dayOfWeek: 6, Events: [] },
                    { name: "ט", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "י", dayOfWeek: 1, Events: [] },
                    { name: "יא", dayOfWeek: 2, Events: [] },
                    { name: "יב", dayOfWeek: 3, Events: [] },
                    { name: "יג", dayOfWeek: 4, Events: [] },
                    { name: "יד", dayOfWeek: 5, Events: [] },
                    { name: "טו", dayOfWeek: 6, Events: [] },
                    { name: "טז", dayOfWeek: 7, Events: [{ type: "🕯️🕯️", text: "שבת קודש" }] },
                    { name: "יז", dayOfWeek: 1, Events: [] },
                    { name: "יח", dayOfWeek: 2, Events: [] },
                    { name: "יט", dayOfWeek: 3, Events: [] },
                    { name: "כ", dayOfWeek: 4, Events: [] },
                    { name: "כא", dayOfWeek: 5, Events: [] },
                    { name: "כב", dayOfWeek: 6, Events: [] },
                    { name: "כג", dayOfWeek: 7, Events: [{ type: " 🕯️🕯️", text: "שבת מברכים" }] },
                    { name: "כד", dayOfWeek: 1, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כה", dayOfWeek: 2, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כו", dayOfWeek: 3, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כז", dayOfWeek: 4, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כח", dayOfWeek: 5, Events: [{ type: "📯", text: "סליחות" }] },
                    { name: "כט", dayOfWeek: 6, Events: [{ type: "📯", text: "סליחות" }] }
                ]
            },
        ]
    })
    let arrCalander
    const add = () => {
        arrCalander = JSON.parse(window.localStorage.getItem("basicCalender"))
        let currentCalander = {
            name: name,
            style: { color: color, colorText: colorText },
            basicCalender: basicCalender
        }
        arrCalander.push(currentCalander)
        window.localStorage.setItem("basicCalender", JSON.stringify(arrCalander))
        setBasicCalender(superBasicCalander)
        setName("")
        setColor("")
        setColorText("")
        setFlag(false)
    }

    const Update = () => {
        let i
        arrCalander = JSON.parse(window.localStorage.getItem("basicCalender"))
        for (i = 0; i < arrCalander.length && arrCalander[i].name != name; i++);
        if (i < arrCalander.length) {
            let currentCalander = {
                name: name,
                style: { color: color, colorText: colorText },
                basicCalender: basicCalender
            }
            arrCalander[i] = currentCalander
            window.localStorage.setItem("basicCalender", JSON.stringify(arrCalander))
            setBasicCalender(superBasicCalander)
            setName("")
            setColor("")
            setColorText("")
            setFlag(false)
        }
        else { swal('שגיאה', `אין אפשרות לעדכן לוח בשם שאינו קיים`, 'error') }
    }

    const Replace = () => {
        let i
        arrCalander = JSON.parse(window.localStorage.getItem("basicCalender"))
        for (i = 0; i < arrCalander.length && arrCalander[i].name != name; i++);
        if (i < arrCalander.length) {
            let currentCalander = {
                name: name,
                style: { color: color, colorText: colorText },
                basicCalender: basicCalender
            }
            arrCalander[i] = currentCalander
            window.localStorage.setItem("basicCalender", JSON.stringify(arrCalander))
            setBasicCalender(superBasicCalander)
            setName("")
            setColor("")
            setColorText("")
            setFlag(false)
        }
        else { swal('שגיאה', `אין אפשרות להחליף לוח בשם שאינו קיים`, 'error') }
    }
    return <><div className="main-layout">
        {/* יש להריץ את הפונקציה רק פעם אחת */}
        {/* {
            useEffect(() => {
                arrCalander = []
                window.localStorage.setItem("basicCalender", JSON.stringify(arrCalander))
            }, [])
        } */}
        <Index mySetChoose={setChoose} mySetBasicCalender={setBasicCalender} mySetFlag={setFlag} setColor={setColor} setColorText={setColorText} setName={setName} mySuperBasicCalander={superBasicCalander} setUpdateC={setUpdateC}></Index>
        <> {
            choose ?
                <>{!flag ?
                    <>
                        <Setting setColor={setColor} setColorText={setColorText} setName={setName} myName={name} mySetFlag={setFlag}></Setting>
                        <Calander myColor={color} myColorText={colorText} myName={name} myBasicCalender={basicCalender}></Calander></>
                    :
                    <>
                        <AddEvent myBasicCalender={basicCalender} mySetBasicCalender={setBasicCalender} myAdd={add} myName={name} myUpdate={Update} updateC={updateC} myReplace={Replace}></AddEvent>
                        <Calander myColor={color} myColorText={colorText} myName={name} myBasicCalender={basicCalender}></Calander>
                    </>
                } </>
                :
                null
        }
        </>
        {/* } */}
        </div>
    </>
}