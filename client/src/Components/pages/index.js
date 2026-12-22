import { useEffect, useRef } from "react";

function App(){
    const inputValue= useRef()
    const buttonValue=()=>{
        inputValue.current.focus()
    }
    useEffect(()=>{
        console.log("Hii i am kiran");
    })
    const inputRef=useRef()
    inputRef.current.focus();
    return(
        <>
        <input ref={inputValue}/>
        <button ref={buttonValue}>Hii</button>
        {
            users.filter((user)=>{
                user.name.include(search)
            })
        }
        <input type="file"/>
        <input value={name} onChange={(e)=>setName(e.target.value)}/>
        <input useRef={inputRef}/>
        </>
    )
}
export default App;