"use client"
import { useState } from "react"

export default function Shorten(){
    const[url,setUrl]= useState("")
    const[shortenUrl,setshortenUrl]= useState("")


    async function submitHandler(){
        const response =await fetch("/api/short",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                url,
                shortenUrl
            })
        })
        console.log(await response.json())
        setUrl("")
        setshortenUrl("")
    }




    return(
        <div>
            <div>
                <input type="text" 
                placeholder="enter the actual url" 
                name="url" 
                value={url} 
                onChange={(e)=>setUrl(e.target.value)} 
                />
                <input type="text" 
                placeholder="enter the url that u want" 
                name="shortenUrl" 
                value={shortenUrl} 
                onChange={(e)=>setshortenUrl(e.target.value)} 
                />
                
                <button type="button" onClick={submitHandler}>Short</button>
            </div>
        </div>
    )
}