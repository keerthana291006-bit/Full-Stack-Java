import React from 'react'

export default function Employee({ name, empid, dept }) {
  return (
    <div style={{ margin:"auto", border: "2px solid black",padding:"8px" ,spacing:"1px",width:"500px",height:"160px"}}>
      <h4 style={{textAlign:"left",padding:"1px",spacing:"1px"}}>Employee Profile</h4>
      <p style={{textAlign:"left"}}>Name: {name}</p>
      <p style={{textAlign:"left"}}>Employee ID: {empid}</p>
      <p style={{textAlign:"left"}}>Department: {dept}</p>
    </div>
  )
}
