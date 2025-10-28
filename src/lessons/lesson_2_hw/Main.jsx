import { CreditCard } from "./CreditCard";

export function Main(){
    return <>
    <CreditCard id="123456789" pay="1234 5698 7586" time="12/30" CVV="789"></CreditCard>
    <CreditCard id="654328971" pay="9876 5423 1498" time="11/27" CVV="825"></CreditCard>
    <CreditCard></CreditCard>
    </>
}