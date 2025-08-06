 
 export default function Condition(props){
 
//     if(props.value){
//         return <h1>Login Sucessfull</h1>


//     }
//     else{
//         return <h1>Please login</h1>
//     }

// ternary operator
// return(props.value)?(<h1>Hello Login Sucessfull</h1>):(<h1>Please login</h1>);

//short cricute
return(props.value)&&(<h1>Hello Welcome</h1>)
 }
