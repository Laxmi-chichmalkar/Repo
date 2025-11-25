import React, { useState } from 'react'

export default function Form() {
    const[text,setText]=useState("Laxmi");
    const clickme=(event)=>{
        event.preventDefault();
        var z=text.toUpperCase();
        setText(z);
        console.log("button clicked"+text);
    }
    const clickhere=(event)=>{
        event.preventDefault();
        var z=text.toLowerCase();
        setText(z);
        console.log("button clicked"+text);
    }
     const[count,setCount]=useState(0);
    const clickhere1=(event)=>{
        event.preventDefault();
        setCount(text.length);
        console.log("button clicked"+text);
    }
    
    const change=(event)=>{
        setText(event.target.value);
    }
    const[mode,setMode]=useState({backgroundColor:'white',color:'black'});
    const clickme1=(event)=>{
        event.preventDefault();
       if(mode.backgroundColor==='white'){
         setMode({backgroundColor:'yellow'});
       }
         else{
             setMode({backgroundColor:'yellow'});
         }
       }
       const clickme2=(event)=>{
        event.preventDefault();
       if(mode.color==='black'){
         setMode({color:'red'});
       }
         else{
             setMode({color:'black'});
         }
       }
      
  return (
    <div>
      <form action="/action_page.php">
    <div class="mb-3 mt-3">
      <label for="comment">Comments:</label>
      <textarea class="form-control" style={mode} rows="5" id="comment" name="text" value={text} onChange={change}></textarea>
    </div>
    <button type="submit" class="btn btn-primary" onClick={clickme}>Uppercase</button>
     <button type="submit" class="btn btn-primary" onClick={clickhere}>Lowercase</button>
      <button type="submit" class="btn btn-primary" onClick={clickme1}>bgcolor</button>
       <button type="submit" class="btn btn-primary" onClick={clickme2}>textcolor</button>
        <button type="submit" class="btn btn-primary" onClick={clickhere1}>count</button>
         <button type="submit" class="btn btn-primary">toggle data</button>
          <button type="submit" class="btn btn-primary">Copy</button>
  </form><br></br>
   count:{count} 
  </div>
  )
}
