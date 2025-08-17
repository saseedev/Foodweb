import React, { useContext } from 'react'
import './Cart.css'
import { Storecontext } from '../../Context/Storecontext'

const Cart = () => {
  const { food_list,
    cartitem,
    removecart,}=useContext(Storecontext)
  return (
    <div className='cart'>
      <div className="cart-item">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Titel</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item,index)=>{
           if(cartitem[item._id]>0){
            return (
              <div>
              <div className='cart-items-title cart-items-item'>
              <img src={item.image} alt="" srcset="" />
              <p>{item.name}</p>
              <p>${item.price}</p>
              <p>{cartitem[item._id]}</p>
              <p>${item.price*cartitem[item._id] }</p>
              <p onClick={()=>removecart(item._id)} className='cross'>x</p>
              </div>
              <hr />
              </div>
            )
           }
        })}
        <div className="cart-bottom">
          <div className="cart-total">
            <h2>Cart Total</h2>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>{0}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delevery Fee</p>
              <p>{2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>{0}</b>
            </div>
            <button>Proceed TO Checkout</button>
          </div>
          
      
        <div className="cart-promocode">
          <div>
            <p>If you have a promo code Enter it here</p>
            <div className='cart-promocode-input'>
              <input type="text"  placeholder='Promo code'/>
              <button>Submit</button>

            </div>
            </div>
          </div>
        </div>
      </div>

     
      
    </div>
  )
}

export default Cart
