import Header from "./components/Header";
import Card from "./components/Card";
import TodoContainer from "./components/TodoContainer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { useState } from "react";


function App()
{

   const [users,setusers] = useState(
        [
            {
                username:"sasi",
                password:"123"
            }
        ]
    )

  return(
   <div>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login users={users} setusers={setusers}/>}></Route>
      <Route path='/Signup' element={<Signup users={users} setusers={setusers}/>}></Route>
      <Route path='/Landing' element={<Landing/>}></Route>
    </Routes>
    </BrowserRouter>
  </div>
  )
}

 export default App;