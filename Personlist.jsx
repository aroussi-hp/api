import React, { useEffect } from 'react'
import Personcard from './Personcard';
import axios from "axios"
import { useState } from 'react';

const Personlist = () => {
    const [preson, setpreson] = useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((res)=> setpreson(res.data));

    });
  return (
    <div>
        {preson.map((el)=> <Personcard el={el}/>)}
    </div>
  )
}

export default Personlist