import React, { useContext } from 'react'
import './Foodisplay.css'
import { Storecontext } from '../../Context/Storecontext'
import Fooditem from '../Fooditem/Fooditem'

const Foodisplay = ({category}) => {

const { food_list}=useContext(Storecontext)

  return (
    <div className='foodisplay' id='foodisplay'>
        <h3>Order Foods</h3>
        <div className="food-display-list">
            {food_list.map((item,index)=>{
                  if(category==='all' || category===item.category){
                    return <Fooditem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
                  }
                
            })}
        </div>




      
    </div>
  )
}

export default Foodisplay
