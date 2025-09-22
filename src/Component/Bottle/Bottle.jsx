import React from 'react';
import './Bottle.css'

const Bottle = ({bottle,handleAddToCart}) => {
    
    const {name,img,price,stock}=bottle

    return (
        <div>
            <div className='space-y-2'>
                <img src={img} alt="" className='rounded-2xl' />
                <h2>Bottle Name: {name}</h2>
                <h2>Bottle Price: {price}$</h2>
                <h2>Bottle InStock: {stock} {stock>0?'(In Stock)':'(Out Of Stock)'}</h2>
                <button onClick={()=>handleAddToCart(bottle)}>Buy Now</button>
            </div>
        </div>
    );
};

export default Bottle;