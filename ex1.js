const prenoms=["ali","sara","mohammed","saad"];

function capitalize(str){
    
    return str[0].toUpperCase()+str.slice(1);
}
const fun1=prenoms.map(item=>capitalize(item));

const afficher=(tab)=>{
    console.log(tab);
}
afficher(fun1);