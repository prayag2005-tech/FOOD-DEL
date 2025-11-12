import React ,{useContext} from 'react'
import './Verify.css'
import { useSearchParams ,useNavigate} from 'react-router-dom';
import { StoreContextTemp } from '../../context/StoreContextTemp';
import axios from 'axios';
import { useEffect } from 'react';

const Verify = () => {

    const [searchParams,setSearchParams]=useSearchParams();
    const success = searchParams.get("success")
    const orderId = searchParams.get("orderId")
    const {url} = useContext(StoreContextTemp);
    const navigate = useNavigate();
    
    const verifyPayment = async () =>{
        const response = await axios.post(url+"/api/order/verify",{success,orderId});
        if (response.data.success) {
            navigate("/myorders");
        }
        else{
            navigate("/")
        }
    }
    useEffect(()=>{
     verifyPayment();
    },[])


    console.log(success,orderId);
  return (
    <div className='verify'>
        <div className="spinner"></div>
      
    </div>
  )
}

export default Verify
