
import { SET_PRODUCTS, ADD_TO_CART, INCREASE_QUANTITY, DECREMENT_QUANTITY } from "../redux/action";

const initialState = {
  products: [],
  cart:[],
                       
};

export const productReducer = (state = initialState, action) => {
  switch (action.type) {

     case SET_PRODUCTS:
      return { ...state, loading: false, products: action.payload };

     case ADD_TO_CART:
       return {  ...state,cart: [...state.cart, {...action.payload, quantity: 1}] };


    case INCREASE_QUANTITY:
    return { ...state, cart: state.cart.map(item => item.id === action.payload ?
            {...item, quantity: item.quantity + 1}  : item )  };


    case DECREMENT_QUANTITY:
    return { ...state, cart: state.cart.map(item => item.id === action.payload ?
             {...item, quantity: item.quantity - 1}   : item )
             .filter(item => item.quantity > 0)  };


    default:
      return state;
  }
};