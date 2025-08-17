import { createContext, useEffect, useState } from "react"
import { food_list } from "../assets/assets"

export const Storecontext=createContext(null)

const StorecontextProvider=(props)=>{

const [cartitem,setCartItem]=useState({})    


const addtocart=(itemId)=>{
    if(!cartitem[itemId]){
        setCartItem((prevs)=>({...prevs,[itemId]:1}))
    }
    else{
        setCartItem((prevs)=>({...prevs,[itemId]:prevs[itemId]+1}))
    }

}

const removecart=(itemId)=>{
    setCartItem((prves)=>({...prves,[itemId]:prves[itemId]-1}))

}


const contextValue={
   food_list,
   cartitem,
   addtocart,
   removecart,
}

useEffect(()=>{
   console.log(cartitem);
   
},[cartitem])

return (
    <Storecontext.Provider value={contextValue}>
        {props.children}

    </Storecontext.Provider>
)

}
export default StorecontextProvider