import React from 'react'
import {useEffect,useState} from 'react'
import axios from 'axios'
 
function EcommerceApp() {
 
    const rating = {display: 'inline-block',
    fontSize: '12px',
    fontWeight: 'bold',
    lineHeight: '2',
    color: '#fff',
    textAlign: 'center',
    borderRadius: '10px',
    backgroundColor: '#28a745',
    width:"60px",
}
 
    const [productList, setProductList] =  useState([]);
        useEffect(()=>{
        axios.get('https://dummyjson.com/products')
        .then((result)=>{
            console.log(result);
            setProductList(result.data.products)
        })
        .catch(err=>{
            console.log(err);
           
        })
    },[])
 
 
  return (
    <div className="container">
      <div style={{ fontSize: "40px", textDecoration: "none", textAlign:"right" }}>
        <a href="/AddToCart">&#128722;</a>
      </div>
     
    <div className="row row-cols-3 row-cols-md-5 g-2">
      {productList.map((product) => (
        <div className="col" key={product.id}>
          <div className="card h-100" style={{ border: "1px solid", height:"400px", overflow:"hidden" }}>
            <img src={product.thumbnail} className="card-img-top" alt={product.title} />
            <div className="card-body">
              <h5 className="card-title">{product.title}</h5>
              <p className="card-text">
                <span style={rating}>{product.rating} ★</span>({product.stock})<br/>
                <strong>₹{product.price}</strong>
                <span>{product.discountPercentage}</span>
              </p>
              <button className='btn btn-success'>Add to cart</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
       
}
 
export default EcommerceApp