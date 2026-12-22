import {useRef,useEffect} from 'react';
const [count,setCount]=useState(0)
const handleClick=()=>{setCount(count+1)}
const Name ="Kiran"
const age = 22
const [name,setName]=useState("Kiran")

console.log(Name);
console.log(age);

if(age>18){
    console.log("You are eligible for voting");
}else{
    console.log("You are not eligible for voting");
}

let isLoggedIn = true;
let result = isLoggedIn ? "You are logged in" : "You are not logged in";

const numbers = [1,2,3,4,5];
const random =numbers.map((number)=>{
    return number*2
})
const evenNumbers = numbers.filter((number)=>{
    return number%2===0
})
const digit=[{
    id:1,
    name:"Kiran",
},{
    id:2,
    name:"Ravi",
}]
const users=digit.find((user)=>{
    return user.name==="Kiran"
})
function App(){
    const inputValue= "Kiran"
    <input value={inputValue}/>
}



useEffect(()=>{
    console.log("Hii")    
},[])

useEffect(()=>{
    const timer=setInterval(()=>{
        console.log("Hii i am kiran");
    },1000)
    return ()=>{
        clearInterval(timer)
    }
})

const fetchUser=async()=>{
    try{
        const response=await axios.get("/api/users")
        setUsers(response.data)

    }catch(error){
        console.log(error.message);
    }
}
const moreUser=async()=>{
    try{
        const response=await axios.post("/api/users",users)
        setUsers(response.data)
    }catch(error){
        console.log(error.message);
    }
}
const extingUser=async()=>{
    try{
        const response=await axios.post(`/api/users/${id}`)
        setUsers(response.data)
    }catch(error){
        console.log(error.message);
    }
}
const removeUser=async()=>{
    try{
        const response=await axios.post("/api/users/${id}")
        setUsers(response.data)
    }catch(error){
        console.log(error.message);
    }
}


function App(){
const [count,setCount]=useState(0)

const handleClick=()=>{
    setCount(count+1)
}
return(
    <>
    <button onClick={handleClick}>clickMe</button>
    <p>{count}</p>
    </>
)
}
export default App;

function Apping(){
    const [count,setCount]=useState({
        name:"",
        age:0,
    })

    const handleClick=()=>{
        setCount({...count,name:"Kiran",age:22})
    }
    return(
        <>
        <p>{count.name}</p>
        <p>{count.age}</p>
        <button onClick={handleClick}>clickMe</button>
        </>
    )
}
export default Apping;




