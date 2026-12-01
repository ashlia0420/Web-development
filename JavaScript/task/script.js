let promise1=fetch("https://fakestoreapi.com/products")
promise1.then((response)=>{
    let promise2=response.json()
    promise2.then((data)=>{
        data.forEach((ele)=>{
            console.log(ele);
           
            //getting the container
            let container=document.getElementById("container")
            
            // creating 20 cards
            let card=document.createElement("div")
            card.innerHTML=
            `<img src=${ele.image}></img>
            <p >${ele.price} </p>
           <button>Add to cart</button>`
           container.append(card);
        })
    })
})
.catch((error)=>{
    console.log(error);
    
})