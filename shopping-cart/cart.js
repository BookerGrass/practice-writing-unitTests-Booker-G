const cart = []

function addItem(cart, item, quantity){
    const existingItemIndex = cart.findIndex(cartItem => cartItem.item === item);

    if (existingItemIndex !== -1){
        cart[existingItemIndex].quantity += quantity;
    }else if (quantity <= 0){
        return;
    
    } else {
        cart.push({item, quantity});
    }
    return cart;
}

function removeItem(cart, item){
    const index = cart.findIndex(cartItem => cartItem.item === item);
    if (index > -1) {
        cart.splice(index, 1);
    }
    return cart;
}

function getTotalItems(cart){
    return cart.reduce((total, cartItem) => total + cartItem.quantity, 0);
}






module.exports = {addItem, removeItem, getTotalItems};




