function Cart({ cartItems }) {
  return (
    <div className="cart">
      <h1>Корзина: {cartItems.length} шт</h1>
        {cartItems.length == 0 ? <div>Корзина пустая</div> : cartItems.map((ele) => {
        return (
          <div className="cart_item">
            <div className="cart_item_img">
              <img src={ele.image} style={{width: "50px"}} />
            </div>
            
              <div className="cart_info_item">
                <div className="cart_item_title"> {ele.brand}</div>
               <div className="cart_item_price">Цена: {ele.price}</div>
           
         </div>
            
       
          <div className="cart_item_btn">
                <button>+</button> 0  <button>-</button>
            </div>
            <div className="remove_btn">❌</div>
          </div>
        );
      })}
      
    </div>
  );
}

export default Cart;
