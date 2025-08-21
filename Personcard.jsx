import React from 'react'

const Personcard = ({el}) => {
  return (
    <div>
    <h1>id:{el.id}</h1>
    <h2>username:{el.username}</h2>
    <h3>email:{el.email}</h3>
    </div>

   
  )
}

export default Personcard