import { useEffect, useState } from "react";
import "./items.css"
import { BsBoxArrowLeft } from "react-icons/bs";
import { BsCart } from "react-icons/bs";
import { NavLink } from "react-router-dom";
import axios from "axios";

const ItemsPage=()=>{

   const [itemsdata,setItemsdata]=useState([])
   const [duplicate,setDuplicate]=useState([])

   const [count,setCount]=useState(1)

   useEffect(()=>{
      secondfun()
   },[count])

   async function secondfun(){
       const data=await axios.get("https://pasovitebackend.onrender.com/getdata")
       setDuplicate(data.data)
       setItemsdata(data.data.slice((count-1)*10,count*10))
   }

   function searchfun(e){
          if(e.target.value==""){
            secondfun()
          }
           let data=duplicate.filter(i=>i.name.includes(e.target.value))
           setItemsdata(data)
   }
   
   async function checkfun(e){
    let a=e.target.value;
       const data=await axios.get("https://pasovitebackend.onrender.com/checkdata/"+a)
       setItemsdata(data.data)
   }

   async function checkfun1(e){
    let a=e.target.value;
     const data=await axios.get("https://pasovitebackend.onrender.com/checkdata1/"+a)
     setItemsdata(data.data)
   }

   async function checkfun2(e){
      let a=e.target.value;
      const data=await axios.get("https://pasovitebackend.onrender.com/checkdata2/"+a)
      setItemsdata(data.data)
   }

    return(
        <div className="itemmain">
            <div className="itemsmain">
                <h1 className="itemshead">Pasovit</h1>
                <div>
                    <NavLink to="/card"><label className="itemsicon"><BsCart /> Cart</label></NavLink>
                  <NavLink to="/"><label className="itemsicon1"><BsBoxArrowLeft /> Log out</label></NavLink>
                </div>
                </div>
                <div className="itemshead1">
                    <h1 className="itemshead2">New Fashion Clothes</h1>
                    <hr/>
                </div>
                <div className="itemsmain2">
                    <div className="itemspart1">
                       <div>
                        <input className="itemsearch" type="search" placeholder="ex:shirt, t-shirt, jeans, hoodie, saree" onChange={searchfun}/>
                       </div>
                       <hr/>
                       <div>
                         <h1 className="itemhead3">CATEGORYS</h1>
                         <div className="itemside"><input className="itemcheck" id="men" type="checkbox" value="men" onClick={checkfun}/><label className="check" htmlFor="men" >Men</label></div>
                         <div className="itemside"><input className="itemcheck" id="women" type="checkbox" value="lady" onClick={checkfun}/><label className="check" htmlFor="women" >Women</label></div>
                         <div className="itemside"><input className="itemcheck" id="kid" type="checkbox"  value="kid" onClick={checkfun}/><label className="check" htmlFor="kid">Kids & Baby</label></div>
                       </div>
                       <hr/>
                       <div>
                         <h1 className="itemhead3">SIZES</h1>
                         <div className="itemside"><input className="itemcheck" id="s" type="checkbox" value="s" onClick={checkfun1}/><label className="check" htmlFor="s">Small</label></div>
                         <div className="itemside"><input className="itemcheck" id="m" type="checkbox" value="m" onClick={checkfun1}/><label className="check" htmlFor="m">Medium</label></div>
                         <div className="itemside"><input className="itemcheck" id="l" type="checkbox" value="l" onClick={checkfun1}/><label className="check" htmlFor="l">Large</label></div>
                         <div className="itemside"><input className="itemcheck" id="xl" type="checkbox" value="xl" onClick={checkfun1}/><label className="check" htmlFor="xl">XLarge</label></div>
                       </div>
                       <hr/>
                       <div>
                        <h1 className="itemhead3">PRICES</h1>
                        <div className="itemside"><input className="itemcheck" id="1" type="checkbox" value="399" onClick={checkfun2}/><label className="check" htmlFor="1">399/-</label></div>
                        <div className="itemside"><input className="itemcheck" id="2" type="checkbox" value="499" onClick={checkfun2}/><label className="check" htmlFor="2">499/-</label></div>
                        <div className="itemside"><input className="itemcheck" id="3" type="checkbox" value="599" onClick={checkfun2}/><label className="check" htmlFor="3">599/-</label></div>
                        <div className="itemside"><input className="itemcheck" id="4" type="checkbox" value="699" onClick={checkfun2}/><label className="check" htmlFor="4">699/-</label></div>
                       </div>
                    </div>
                    <div className="itempart4">
                       <div className="itemspart2">
                        <div className="itempart3">
                           {itemsdata.map((item,index)=>(
                              <NavLink to={`/oneitem/${item._id}`}><div key={index}>
                                <img className="itemimg" src={item.image} alt="image"/>
                                <h1 className="itemhead4">{item.name}</h1>
                                <div className="itemtext"><label className="itemprice">{item.price}/-</label><label className="itemcat">{item.category}</label><label className="itemsize">{item.sizes}</label></div>
                              </div></NavLink>
                           ))}
                         </div>
                       </div>
                        <div>
                          <button onClick={()=>setCount(count-1)} disabled={count==1}>{`<<`}</button>
                          <label className="itemnum">{count}</label>
                          <button onClick={()=>setCount(count+1)} disabled={count==3}>{`>>`}</button>
                         </div>
                         </div>
            </div>
        </div>
    )
}

export default ItemsPage;