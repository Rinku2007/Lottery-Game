import "./Ticket.css"
import TicketNum from "./ticketNum";
export default function Ticket ({ticket}){
    return (
        <div className="Ticket">
            <p>Ticket</p>
            <br></br>
            <div>
                {ticket.map((num,idx)=>(
                    <TicketNum num={num} key={idx}/>

                ))}
            </div>    
        </div>
    )

}