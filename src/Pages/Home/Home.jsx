import React, { useState } from 'react'
import './Home.css'
import Header from '../../Components/Header/Header'
import Exploremenu from '../../Components/Exploremenu/Exploremenu'
import Foodisplay from '../../Components/FoodDisplay/Foodisplay'

const Home = () => {
  const [category,setCategory]=useState('all')
  console.log(category);
  
  return (
    <div>
      <Header/>
      <Exploremenu category={category} setCategory={setCategory}/>
       <Foodisplay category={category} />
       
    </div>
  )
}

export default Home
