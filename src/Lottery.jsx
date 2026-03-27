import { useState } from "react"
import { genTicket , sum } from "./helper";
import Ticket from "./Ticket"
export default function Lottery({n,winningSum}){
    let [ticket,setTicket] = useState(genTicket(n));
    let isWinning =sum(ticket) === winningSum;
    let buyTicket=()=>{
        setTicket(genTicket(n));
    }
    return (
        <div style={{display:'flex', alignItems:"center", flexDirection:"column", backgroundColor:"skyblue", height: "100vh", width:"100%"}}>
            <h1 style={{ color: "black" }}>Lottery Game!</h1>
            <Ticket ticket={ticket}/>
            <br></br>
            <button style={{ backgroundColor: "green", borderRadius:"10px"}} onClick={buyTicket}>Buy Ticket</button>
            <h3 style={{ color: "green" }}>{isWinning && "Congratulations, you won!"}</h3>
        </div>
    )
}