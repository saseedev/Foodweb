import React, { useContext } from 'react'
import './Fooditem.css'
import { assets } from '../../assets/assets'
import { Storecontext } from '../../Context/Storecontext'

const Fooditem = ({id,name,price,description,image}) => {



  const { food_list,
    cartitem,
    addtocart,
    removecart}=useContext(Storecontext)

  return (
    <div className='fooditem'>
        <div className="food-item-img-container">
            <img className='food-item-img' src={image} alt="" srcset="" />
            {
              !cartitem[id]
                     ?<img className='add' onClick={()=>addtocart(id)} src={assets.add_icon_white} alt=''/>
                     :<div className='food-item-counter'>
                         <img onClick={()=>removecart(id)}   src={assets.remove_icon_red} alt="" srcset="" />
                         <p>{cartitem[id]}</p>
                          <img onClick={()=>addtocart(id)} src={assets.add_icon_green} alt="" srcset="" />
                     </div>
            }

        </div>
        <div className="food-item-info">
            <div className="food-item-name-rating">
                <p>{name}</p>
                <img src={assets.rating_starts} alt="" srcset="" />
            </div>
            <p className="food-item-desc">{description}</p>
            <p className="food-item-price">${price}</p>
        </div>

      
    </div>
  )
}

export default Fooditem
