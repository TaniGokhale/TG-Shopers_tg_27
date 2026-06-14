import React, { useEffect, useRef, useState } from 'react'

export default function Corosal({data}) {


let corosalstyle={
  width:"100%",
  height:"150px",
  border:"1px solid red",
  display:"flex",
  position:"relative",
  alignItems:"center",
  justifyContent:"space-evenly"
}


let imgstyle={
width:"100%",
height:"90%"

}
let prevbtnstyle={
  width:"50px",
  height:"20px",
  position:"absolute",
  left:"80px"
 
}

let rightbtnstyle={
    width:"50px",
  height:"20px",
  position:"absolute",
  right:"80px"
}

//-----------------------------------

let images=data

let [curr,setCurr]=useState(0)

let timer=useRef(null)

useEffect(()=>{
  setTimer()
},[curr])


function setTimer(){
  if(timer.current==null){
    timer.current=setInterval(() => {
      setCurr((prev)=>{
        let val=prev>=images.length-1 ? 0 :prev+1
        // console.log(val);
        return val
        
      })
    }, 3000);
  }else{
    return
  }
}





function next(){
  setCurr((prev)=>{
    let val=prev>=images.length-1?0:prev+1

    return val
  })
}


function prev(){
  let val=curr<=0?images.length-1:curr-1
  setCurr(val)
}


  return (
    <div style={{
      display:"flex"
    }}>
       {/* <div><button style={prevbtnstyle}  onClick={prev}>prev</button></div>  */}
            
          <img style={imgstyle} src={images[curr]} alt="" />

        {/* <div><button style={rightbtnstyle} onClick={next}>next</button></div> */}
    </div>
  )
}
