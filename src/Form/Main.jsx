import { useState } from "react"
import { BankDetails } from "./BankDetails"
import { FamilyDetails } from "./FamilyDetails"
import { MultiForm } from "./MultiForm"
import { PersonalDetails } from "./PersonalDetails"
import { Studies } from "./Studies"
import { FinalDetails } from "./FinalDetails"

export const Main = () => {

        const [firstName, setFirstName] = useState()
        const [lastName, setLastName] = useState()
        const [id, setId] = useState()
    
    return <>
        <MultiForm>
            <PersonalDetails setFirstName={setFirstName} setLastName={setLastName} setId={setId}></PersonalDetails>
            <FamilyDetails></FamilyDetails>
            <Studies></Studies>
            <BankDetails></BankDetails>
            <FinalDetails firstName={firstName} lastName={lastName} id={id}></FinalDetails>
        </MultiForm>
    </>
}