import { useState } from "react";
import "./account.css"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import {SyncLoader} from "react-spinners"

const AccountPage=()=>{

   const [userdata,setUserdata]=useState({
    name:"",
    gmail:"",
    password:""
   })

   const [status,setStatus]=useState(false)

   function formfun(e){
      const {name,value}=e.target;
      setUserdata({...userdata,[name]:value})
   }

   const nav=useNavigate()

   async function submitfun(e){
       e.preventDefault();
       setStatus(true)
       const data=await axios.post("https://pasovitebackend.onrender.com/formdata/",userdata)
       if(data.data=="ok"){
          setStatus(false)
          nav("/")
       }
   }


    return(
        <div>
            <div className="formmain">
                <form onSubmit={submitfun}>
                    <h1 className="formhead">Account</h1>
                    <div>
                        <h1 className="formhead1">Name *</h1>
                        <input className="forminput" type="text" placeholder="name" name="name" onChange={formfun} required/>
                    </div>
                    <div>
                        <h1 className="formhead1">Gmail *</h1>
                        <input className="forminput" type="gmail" placeholder="gmail" name="gmail" onChange={formfun} required/>
                    </div>
                    <div>
                        <h1 className="formhead1">Password *</h1>
                        <input className="forminput" type="password" placeholder="password" name="password" onChange={formfun} required/>
                    </div>
                    <div>
                        <div>
                            {status?<><SyncLoader /></>:<></>}
                        </div>
                        <input className="formsubmit" type="submit"/>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AccountPage;