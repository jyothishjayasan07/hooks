const reducer = (state, action) => {
    switch(action.type){
     case "increment":
         return {
             ...state,
             value:state.value+1,
             count:state.count+1
         }
         case "decrement":
             return {
                 ...state,
                 value:state.value-1,
                 count:state.count+1
             }   
         case "yellow":
             return{
                 ...state,
                 color:"yellow"
             } 
             case "blue":
                 return{
                     ...state,
                     color:"blue"
                 }   
                        
 
    }
   };
   export default reducer