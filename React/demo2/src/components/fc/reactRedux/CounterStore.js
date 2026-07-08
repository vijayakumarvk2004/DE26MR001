import { legacy_createStore as createStore } from "redux";
 
const initialState = {
    count:0
};
function counterReducer(state, action){
    console.log("state: ",state);
    console.log("action: ",action);
let {count} = state;
   
   
    if(action.type == "increment"){
        return {...state, count: count + 1};
    }else if(action.type == "decrement"){
        return {...state, count: count - 1};
    }else if(action.type == "reset"){
        return {...state, count: 0};
    }else{
        return state;
    }
   
   
}
 
 
export const counterStore = createStore(counterReducer, initialState)
 