import React, { useReducer } from "react";
import {
  cartReducer,
  initialState,
  selectCartItems,
  selectTotalItems,
  selectTotalPrice,
} from "./cartReducer";

function Cart() {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const items = selectCartItems(state);
  const totalItems = selectTotalItems(state);
  const totalPrice = selectTotalPrice(state);

  return (
    <div>
      <h1>Carrello</h1>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_ITEM",
            payload: { id: 1, name: "Mouse", price: 25 },
          })
        }
      >
        Aggiungi Mouse
      </button>

      <button onClick={()=>dispatch({type: "CLEAR_CART"})}>Clear</button>

      <p>Articoli: {totalItems}</p>
      <p>Totale: €{totalPrice}</p>
    </div>
  );
}

export default Cart;
