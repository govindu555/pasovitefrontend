import { NavLink, useNavigate } from "react-router-dom";
import "./login.css"
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const LoginPage=()=>{
  
    const [userdata,setUserdata]=useState({
        gmail:"",
        password:""
    })

    const [totaldata,setTotaldata]=useState([])

    const [err1,setErr1]=useState(false)
    const [err2,setErr2]=useState(false)

    const [count,setCount]=useState(false)

    useEffect(()=>{
         secondfun()
    },[])

    async function secondfun(){
       const data=await axios.get("https://pasovitebackend.onrender.com/getuserdata")
       setTotaldata(data.data)
    }
   
    function formfun(e){
        setErr1(false)
        setErr2(false)
        setCount(false)
        const {name,value}=e.target;
        setUserdata({...userdata,[name]:value})
    }

    const nav=useNavigate()

    function submitfun(e){
        e.preventDefault();
       
        for(let i of totaldata){
            if(i.gmail==userdata.gmail){
                 setCount(true)
                 setErr1(false)
                 break;
            }
            else{
                setErr1(true)
            }
        }

        if(count){
            for(let i of totaldata){
                if(i.password==userdata.password){
                   nav("/items")
                }
                else{
                    setErr2(true)
                }
            }

        
        }   
     }     

    return(
        <div className="loginmain">
            <div >
                <form onSubmit={submitfun}>
                    <h1 className="loginhead">Login</h1>
                    <div>
                        <h1 className="loginhead1">Gmail *</h1>
                        <input className="logininput" type="gmail" placeholder="gmail" name="gmail" onChange={formfun} required/>
                    </div>
                    {err1?<p className="err">Sorry, Gmail is wrong...</p>:<p></p>}
                    <div>
                        <h1 className="loginhead1">Password *</h1>
                        <input className="logininput" type="password" placeholder="password" name="password" onChange={formfun} required/>
                    </div>
                    {err2?<p className="err">Sorry, Password is wrong...</p>:<p></p>}
                    <div>
                        <p>If has no Account ? <NavLink to="/account">Sign Up</NavLink></p>
                    </div>
                    <div>
                        <input className="loginsubmit" type="submit"/>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginPage;