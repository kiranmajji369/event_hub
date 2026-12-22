import {useState, useEffect} from 'react';
import {axios} from "axios"

function App(){
    const [email,setEmail]=useState()
    const [password,setPassword]=useState()
    const handleLogin =()=>{
        console.log(email);
        console.log(password);
            }
    useEffect(()=>{
        axios.post('/login',{email,password,})
        .then((res)=>{
            console.log(res.data);
            
        })
        localStorage.setItem("token",res.data.token)
    })
    return(
        <>
        <input type="email" onClick={(e)=>setEmail(e.target.value)} />
        <input type="password" onClick={(e)=>setPassword(e.target.value)}/>
        <Button onClick={handleLogin}>Click me</Button>
        </>
    )
}
export default App;