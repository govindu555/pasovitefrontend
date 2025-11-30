import { NavLink, useNavigate, useParams } from "react-router-dom";
import "./oneitem.css"
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

const OneItemPage=()=>{
  
    let pa=useParams()
    let id=pa.id

    let [itemsdata,setItemsdata]=useState({})

    let [status,setStatus]=useState(false)

    useEffect(()=>{
         secondfun()
    },[])

    async function secondfun(){
        const data=await axios.get("https://pasovitebackend.onrender.com/onedata/"+id)
        setItemsdata(data.data)
    }

    const nav=useNavigate()

    async function addfun(){
         let data={name:itemsdata.name,
          description:itemsdata.description,
          price:itemsdata.price,
          image:itemsdata.image,
          category:itemsdata.category,
          sizes:itemsdata.sizes}
        await axios.post("https://pasovitebackend.onrender.com/carddata/",data)
        nav("/card")
    }

    function buyfun(){
          setStatus(true)
    }
    
    return(
        <div>
            <div className="oneitemmain">
                <div><img className="oneitemimage" src={itemsdata.image} alt="image"/></div>
                <div>
                    <h1>{itemsdata.name}</h1>
                    <p>{itemsdata.description}</p>
                    <p>Category : {itemsdata.category}</p>
                    <p>Size : {itemsdata.sizes}</p>
                    <p>Price : {itemsdata.price}/-</p>
                    <div>
                        <button className="oneitembtn" onClick={buyfun}>Buy Now</button>
                        <button className="oneitembtn" onClick={addfun}>Add to Cart</button>
                        <NavLink to="/items"><button className="oneitembtn">Back</button></NavLink>
                    </div>
                </div>
            </div>
            {status&&<p className="final">Congratulations, Your Order Placed...</p>}
        </div>
    )
}

export default OneItemPage;