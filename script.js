//Requirement : Make a Business Name Generator with the given set of names ....No Arrays should be used

 function Adjs()
 {
    let adj1="Amazing";
    let adj2="Crazy"
    let adj3="Fire"

    let randNum = Math.floor(Math.random() * (3-1+1)) + 1

    if(randNum == 1){return adj1}
    else if(randNum == 2){return adj2}
    else if(randNum == 3){return adj3}
}
 function shops()
 {
    let adj1="Engine";
    let adj2="Foods"
    let adj3="Garments"

    let randNum = Math.floor(Math.random() * (3-1+1)) + 1

    if(randNum == 1){return adj1}
    else if(randNum == 2){return adj2}
    else if(randNum == 3){return adj3}
}
 function others()
 {
    let adj1="Bros";
    let adj2="Limited"
    let adj3="Hub"

    let randNum = Math.floor(Math.random() * (3-1+1)) + 1

    if(randNum == 1){return adj1}
    else if(randNum == 2){return adj2}
    else if(randNum == 3){return adj3}
}

console.log(`Generated Buisness Name : ${Adjs()} ${shops()} ${others()}`)