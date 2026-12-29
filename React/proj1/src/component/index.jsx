import { useState } from "react";
import data from "./data";
import './styles.css'
function Marimba()
{
    const [selected,setSelected]=useState(null);
    const [enableMultiSelection,setEnableMultiSelection]=useState(false)
    const [multiple,setMultiple]=useState([])

    function handleMultiSelection(getCurrentId)
    {
        // console.log("toggle ",enableMultiSelection);
        let cpy=[...multiple];
        const findIndexOfCurrentId=cpy.indexOf(getCurrentId)
        console.log(findIndexOfCurrentId);
console.log("before: ",cpy);

        if(findIndexOfCurrentId===-1) cpy.push(getCurrentId)
        else cpy.splice(findIndexOfCurrentId,1)    
    setMultiple(cpy);
    
        
    }

    function handleSingleSelection(getCurrentId)
    {
        setSelected(getCurrentId === selected?null:getCurrentId)
        
    }
    return(
        <div className="wrapper">
            <button onClick={()=>setEnableMultiSelection(!enableMultiSelection)}>Enable multi selection</button>
            <div className="marimba">
            {
                data && data.length > 0?
                data.map(dataItems=>
                    <div className="items" key={dataItems.id}>
                        <div onClick={enableMultiSelection? ()=>handleMultiSelection(dataItems.id):()=>handleSingleSelection(dataItems.id)} className="title">
                            <h3>{dataItems.question}</h3>
                            <span>+</span>
                        </div>
                        {
                            selected === dataItems.id || multiple.includes(dataItems.id)?(
                                <div className="content">
                                    {dataItems.answer}
                                </div>
                            ):null
                        }
                        
                    </div>
                )
                 :
                 <div>Data not found</div>
            }
            </div>
        </div>
    )
}

export default Marimba;