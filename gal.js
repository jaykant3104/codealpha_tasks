const popup=document.getElementById("popup");
const popupImg=document.getElementById("popup-img");

function openImage(src){
popup.style.display="flex";
popupImg.src=src;
}

function closeImage(){
popup.style.display="none";
}