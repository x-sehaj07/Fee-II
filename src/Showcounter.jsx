import { useContext } from "react";
import {Countercontext} from './Countercontext'
function Showcounter(){
    const {count,inc}=useContext(Countercontext);
    return(
        <>
        <h1> Show counter value</h1>
        <p>{count}</p>
        <button onClick={inc}>Increase</button>
        </> 
    )
}
export default Showcounter;