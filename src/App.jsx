
import './App.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import LoginPage from './login/login';
import AccountPage from './account/account';
import ItemsPage from './items/items';
import OneItemPage from './oneitem/oneitem';
import CardPage from './card/card';

const App=()=>{

  return (

    <>
    <div>
      <BrowserRouter>
         <Routes>
            <Route path='/' Component={LoginPage}/>
            <Route path='/account' Component={AccountPage}/>
            <Route path='/items' Component={ItemsPage}/>
            <Route path='/oneitem/:id' Component={OneItemPage}/>
            <Route path='/card' Component={CardPage}/>
         </Routes>
      </BrowserRouter>
    </div>
      
    </>
  )
}

export default App;
