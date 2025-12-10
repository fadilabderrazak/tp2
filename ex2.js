const produits=[{ nom : "Pomme", prix: 3},
    { nom : "Bannane", prix: 2},
    { nom : "Kiwi", prix: 5},
    { nom : "Mangue", prix: 8}];
    
    function filtrerProduits(tableau, callback){
    const res=[];
    for(item of tableau){
        if(callback(item))
            res.push(item);
    }
    return res;
    }
    const fun1=filtrerProduits(produits,function(produit){
        return produit.prix<5;
    });
    
    const afficher=(tab)=>console.log(tab);
    
    afficher(fun1);