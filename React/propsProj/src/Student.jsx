import React from "react"


function Student()
{
    const Student=(prop)=>{
    console.log(prop);
}
    return(
        <div>
            <h2>MacFast Victims Details</h2>
            <p>Victim Name: {prop.name}</p>
            <p>Victim rollno: {prop.roll}</p>

        </div>
    )

}
export default Student