import { createContext, useEffect, useState } from 'react';
// import { food_list } from "../assets/assets";
import axios, { Axios } from 'axios';


export const StoreContextTemp = createContext(null);

const StoreContextTempProvider = ({ children }) => {


  const [cartItems,setCartItems]=useState({});
  const url ="http://localhost:4000"
  const [token,setToken] = useState("");
  const [food_list,setFoodList]=useState([])

  const addToCart= async (itemId)=>{
    if(!cartItems[itemId]){
      setCartItems((prev)=>({...prev,[itemId]:1}))
    }
    else{
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
    
    }
    if (token) {
      await axios.post(url+"/api/cart/add",{itemId},{headers:{token}})
    }
  }
const removeFromCart =  async (itemId) => {
  setCartItems((prev) => {
    const updatedCart = { ...prev };
    if (updatedCart[itemId] > 1) {
      updatedCart[itemId] -= 1;
    } else {
      delete updatedCart[itemId];
    }
    return updatedCart;
  });
if (token) {
  await axios.post(url+"/api/cart/remove",{itemId},{headers:{token}})
  
}

};


// useEffect(()=>{
// console.log(cartItems);
// },[cartItems])
const getTotalCartAmount=()=>{
  let totalAmount=0;
  for(const item in cartItems)
  {
    if(cartItems[item]>0){
    // let itemsInfo= food_list.find((product)=>product._id===item);
    let itemsInfo = food_list.find((product) => String(product._id) === String(item));

    totalAmount +=itemsInfo.price*cartItems[item];
    }
  }
    return totalAmount;
}

const fetchFoodList = async () => {
 const response = await axios.get(url+"/api/food/list")
setFoodList(response.data.data)
}

 const loadCartData = async (token) => {
  const response = await axios.post(url+"/api/cart/get",{},{headers:{token}});
 setCartItems(response.data.cartData);
}

useEffect(()=>{
 
 async function loadData() {
  await fetchFoodList();
  if (localStorage.getItem("token")) {
  setToken(localStorage.getItem("token"));
  await loadCartData(localStorage.getItem("token"));

 }
 }
 loadData();
},[])



  const contextValue = { food_list,cartItems,setCartItems,addToCart,removeFromCart,getTotalCartAmount,url,token,setToken};
  return (
    <StoreContextTemp.Provider value={contextValue}>
      {children}
    </StoreContextTemp.Provider>
  );
};

export default StoreContextTempProvider;


