import './bottles.css'
import React, { use, useEffect, useState } from 'react';
import Bottle from '../bottle/bottle';
import { addToStoredCart, getStoredCart, removeFromCart } from '../../utilities/localStorage';
import Cart from '../cart/Cart';


const Bottles = ({ bottlesGitApiPromise }) => {
    // console.log(bottlePromise);
    // const bottles=use(bottlesPromise)
    // console.log(bottles);
    const bottlesGitApi = use(bottlesGitApiPromise)
    // console.log(bottlesGitApi);

    const [cart, setCart] = useState([])

    // useEffect
    useEffect(() => {
        const storedCartIds = getStoredCart()

        let storedCart = [];

        for (const id of storedCartIds) {
            // console.log(id);
            const cartBottle = bottlesGitApi.find(bottle => bottle.id === id)
            if (cartBottle) {
                storedCart.push(cartBottle)
            }
            // console.log(storedCart);
            setCart(storedCart)
        }
    }, [bottlesGitApi])

    const handleAddToCart = (bottle) => {
        // console.log('cart added',bottle);
        const newCart = [...cart, bottle]
        setCart(newCart)
        // set the bottle in LocalStorage
        addToStoredCart(bottle.id)
    }

    const handleRemoveFromCart = id => {
        // console.log('remove id', id);

        const remainingCart = cart.filter(bottle => bottle.id !== id);
        setCart(remainingCart)
        removeFromCart(id)
    }

    return (
        <div>

            <h1 className='text-center' >Bottles</h1>
            <p className='text-center'>Added To Cart: {cart.length}</p>
            <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            <div className='card grid grid-cols-3 gap-4 text-center'>
                {
                    bottlesGitApi.map(bottle => <Bottle
                        key={bottle.id}
                        bottle={bottle}
                        handleAddToCart={handleAddToCart}
                    ></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;