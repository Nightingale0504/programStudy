let h1Node=document.getElementsByTagName("h1")[0];
let parentNode=h1Node.parentNode;
alert(parentNode.nodeName);

let ulNode=document.getElementsByTagName("ul")[0];
let liNodes=ulNode.childNodes;
alert(liNodes.length);
// length=2*len+1, include text node( include " " )
alert((liNodes.length-1)/2)

// let firstChileNode=ulNode.firstChild;
// let lastChileNode=ulNode.lastChild;
// let nextChileNode=ulNode.nextSibling;
// let previousChileNode=ulNode.previousSibling;

// let firstLiElement=ulNode.firstElementChild;
let lastLiElement=ulNode.lastElementChild;
alert(lastLiElement.innerText)

// let previousElement=ulNode.previousElementSibling;
let nextElement=ulNode.nextElementSibling;
alert(nextElement.innerHTML)

// function f(opt){
//     let img=""
//     if (opt==="dog"){
//         img="images/dog.png";
//     }else if(opt==="mai"){
//         img="images/mai.png";
//     }
//     let imgNode=document.getElementsByTagName("img")[0];
//     imgNode.setAttribute("src", img);
// }
function f1(){
    let ulParentNode=document.getElementsByTagName("ul")[0];
    let liNode=document.createElement("li");
    liNode.innerText="Grape";
    ulParentNode.append(liNode);
}
function f2(){
    let ulParentNode=document.getElementsByTagName("ul")[0];
    let liNode=document.createElement("li");
    liNode.innerText="Strawberry";
    ulParentNode.insertBefore(liNode, ulParentNode.firstChild);
}
function f3(){
    let appleElement=document.getElementsByTagName("li")[0];
    let newAppleElement=appleElement.cloneNode(true);
    let ulParentNode=document.getElementsByTagName("ul")[0];
    ulParentNode.appendChild(newAppleElement);
}