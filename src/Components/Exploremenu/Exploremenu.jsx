import React from 'react'
import './Exploremenu.css'
import { menu_list } from '../../assets/assets'

const Exploremenu = ({category,setCategory}) => {
  return (
    <div className='exloremenu' id='exloremenu'>
        <h2>Menu List</h2>
        <p className='exloremenu-text'>Discover our delectable menu, crafted with passion and featuring a variety of flavorful dishes to satisfy every craving. From savory starters to indulgent.</p>
        <div className="exloremenu-list">
            {menu_list.map((item,index)=>{
                return( <div onClick={()=>setCategory(prev=>prev===item.menu_name?'all':item.menu_name)} key={index} className='exploremenulist-item'>
                    <img className={category===item.menu_name?'active':''} src={item.menu_image} alt="" srcset="" />
                    <p>{item.menu_name}</p>


                </div>)
            })}
        </div>
       <hr/>
      
    </div>
  )
}

export default Exploremenu
