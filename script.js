var button= document.querySelector(".btn");
button.addEventListener("click",function(){
    document.querySelector(".options").classList.toggle("open")
});
/* menu*/


var up=0;
var center =1;
var down=2;
localStorage.setItem("center",center);

document.addEventListener("keydown",function(event){
   if(event.key==="ArrowUp"){
    if(up>0){
     up--;
     center--;
     localStorage.setItem("center",center);
     down--;
     display();
    }
    
   }else if(event.key==="ArrowDown"){
    if(center<25){
         up++;
       center++;
        localStorage.setItem("center",center);
       down++;

       display();
    }
    
   }
   
});

document.getElementById("upBtn").addEventListener("click", function() {
    if(up>0){ 
  up--;
  center--;
   localStorage.setItem("center",center);
  down--;
  display();
    }
});

document.getElementById("downBtn").addEventListener("click", function() {
   if(center<25){
  up++;
  center++;
   localStorage.setItem("center",center);
  down++;
  display();
   }
});



function display(){
    
    if(center==25){
        document.querySelector(".first").innerHTML=up;
        document.querySelector(".second").innerHTML=center;
        document.querySelector(".third").innerHTML="1";
    }else if(center==1){
        document.querySelector(".first").innerHTML="25";
        document.querySelector(".second").innerHTML=center;
        document.querySelector(".third").innerHTML=down;
    }else{
        document.querySelector(".first").innerHTML=up;
        document.querySelector(".second").innerHTML=center;
        document.querySelector(".third").innerHTML=down;
    }
 
}
 display();




window.addEventListener("load", function() {
    document.querySelector(".play").addEventListener("click", function() {
        let center = parseInt(localStorage.getItem("center")) || 1;
        localStorage.setItem("center", center);
        localStorage.setItem("pot", 0);
        window.location.href = "./game.html";
         
    });
});


