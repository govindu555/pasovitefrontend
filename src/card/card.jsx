import { useEffect } from "react";
import "./card.css"
import axios from "axios";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const CardPage=()=>{

    useEffect(()=>{
          secondfun()
    },[])

    const [itemsdata,setItemsdata]=useState([])

    async function secondfun(){
        const data=await axios.get("https://pasovitebackend.onrender.com/carditem")
        setItemsdata(data.data)
    }

    async function deletefun(id){
           const data=await axios.delete("https://pasovitebackend.onrender.com/delete/"+id)
           setItemsdata(data.data)
    }

    return(
        <div>
          <div className="cardmain">
             {itemsdata.map((item,index)=>(
                <div>
                    <div key={index} className="cardpart">
                        <div><img className="cardimg" src={item.image}/></div>
                        <div>
                            <h1 className="cardhead">{item.name}</h1>
                            <h1 className="cardhead">{item.price}/-</h1>
                            <button className="carddelete" onClick={()=>deletefun(item._id)}>Delete</button>
                        </div>
                    </div>
                </div>
             ))}
             <div>
             </div>
          </div>
           <NavLink to="/items"><button className="cardbtn">Back</button></NavLink>
        </div>
    )
}

export default CardPage;