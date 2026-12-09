function f1(){
    let imgNode=document.getElementById("img1");
    let divParentNode=imgNode.parentNode;
    divParentNode.removeChild(imgNode);
}
function f2(){
    let imgNode=document.getElementById("img2");
    let newImgNode=document.createElement("img");
    newImgNode.setAttribute("src","images/qrcode1.png");
    let divParentNode=imgNode.parentNode;
    divParentNode.replaceChild(newImgNode, imgNode);
}