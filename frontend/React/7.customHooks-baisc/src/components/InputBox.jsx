import React, { useEffect, useState } from 'react'
import './InputBox.css'
import useGetCurrencyList from '../hooks/useGetCurrencyList';
function InputBox({label,defCurr}){

  const [currCurrency,setCurrCurrency]=useState(defCurr)
  let currencyList=useGetCurrencyList(currCurrency)
  console.log('currencyList:   ',currencyList);
  

  return(
    <>
    <div className="inputBox">
      <label>{label}</label>
      <input className='inputCont' type="number" placeholder='Enter The Numbers'
      onChange={(e)=>console.log(defCurr)}
      />

      <select className='currList' value={currCurrency} onChange={(e)=>setCurrCurrency(e.target.value)}>
        {
          currencyList.map((currency)=>(
            <option key={currency} value={currency}>{currency}</option>
          ))
        }
      </select>

    </div>
    </>
  )
}
 
export default InputBox