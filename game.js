/*/////////////////////countDown///////////////////////////////////////*/
let countDown = document.querySelector("#count");
///////////////////////////////////////////////////////////////////////

document.querySelector("#last").style.display="none";
document.querySelector(".thescore").style.display="none";

let instruct=document.querySelector(".instruct")
instruct.innerHTML="match the units of your results only";
instruct.style.color="rgba(44, 78, 65, 0.99)"

  // Countdown
 
     for (let a = 3; a > 0; a--) {
    setTimeout(() => {
      countDown.innerHTML = a;
      setTimeout(() => {
        countDown.innerHTML = "";
      }, 500);
    }, 1000 * (4-a));
  }
  

 

/*//////////////////////////////////////game////////////////////////////////////////////////////////*/

let againRaw=Number(localStorage.getItem("again"));
let level;
let pot =Number(localStorage.getItem("pot"));
console.log("pot"+pot);
 
if (pot > 0) {
  level = Number(localStorage.getItem("again")); //previously stored value

} else {
    
      level = Number(localStorage.getItem("center")) || 0; //first time
}

 
 


/*/////////////////////////////////position/////////////////////////////*/
const cell=document.querySelectorAll("#positions .cell");

var time=(3 - ( level/ 11) + 1) * 1000;
var trials = Math.floor(20 + level * 3.5);
var mental =document.querySelector(".mind");


document.querySelector("#not").innerHTML="level:"+level+";";
/*position*/
let pcontainer =[];//yes
let pmarkcontainer=[];//yes
let resPindex=[];//yes
let p = 0;

/*mental*/
let mcontainer =[];//yes
let mmarkcontainer =[];//yes
let resmindex =[];//yes
let s=0;

setTimeout(()=>{
 
   

    for(let i=0;i<trials;i++){
      setTimeout(()=>{
        instruct.style.color="rgba(84, 40, 75, 0.98)"
        p =i;
        s=i;
        var x=Math.floor(Math.random()*16);//position
        cell[x].style.backgroundColor="antiquewhite";
        cell[x].style.borderRadius="10px";
        pcontainer.push(x);

        //maths
        //setting users maths engagement
       
        
          var y=Math.floor(Math.random()*100);//first num
        var u =Math.floor(Math.random()*100);//second num
        
        var v = Math.floor(Math.random()*2);//operation
        //end
        if(v==0){
            var cal = y-u;
            var sym="-";
          }else{
          var cal =y+u;
          var sym="+";
        }
        
           var mon= Math.abs((cal)%10);
      
      mcontainer.push(mon);
      mental.innerHTML=y+sym+u;
    

setTimeout(() => {
  cell[x].style.backgroundColor = "";// clear it
}, 400); // after 2 seconds, hide

    },time*i);
    }
   
     /*response */

     /*position*/
     
      var vep =-1;
      document.querySelector(".position").addEventListener("click", function() {
  
       if(vep!=p){
      
       resPindex.push(p);
       //console.log(p);
       vep =p;}else{console.log("already clicked");}

});
 
 /*maths*/

  var yep =-1;
      document.querySelector(".mental").addEventListener("click", function() {
  
       if(yep!=s){
    
       resmindex.push(s);
       //console.log(s);
       yep =s;}else{console.log("already clicked");}

});


},5000);


/*answer*/
setTimeout(()=>{
for(var m=0;m + level < pcontainer.length;m++){
  var past=pcontainer[m] ;
   var present=pcontainer[m+level];
   var pastm =mcontainer[m];//maths
   var presentm=mcontainer[m+level];//maths

   if(past==present){
     pmarkcontainer.push(m+level);
     console.log(m+level);
   
    }
  if (pastm==presentm){
    mmarkcontainer.push(m+level);
  }
  }

},time*trials+6000);



    




//////////score////////////////////////////////////////////////////////////////////////////////////////////
var pcorrect=0;
var mcorrect=0;

setTimeout(()=>{
for(var t=0;t<pmarkcontainer.length;t++){
  var pgive=pmarkcontainer[t];
  for(var q=0;q<resPindex.length;q++){
    var resPgive=resPindex[q];
    if(resPgive==pgive){
      pcorrect++;
    }
  }
}

for(var v=0;v<mmarkcontainer.length;v++){
  var mgive=mmarkcontainer[v];
  for(var e=0;e<resmindex.length;e++){
    var resmgive=resmindex[e];
    if(resmgive==mgive){
      mcorrect++;
    }
  }


}

setTimeout(()=>{
  var possibleCorrect=pmarkcontainer.length+mmarkcontainer.length;
  var Tofalse=resPindex.length+resmindex.length;
  var tcorrect=pcorrect+mcorrect;//total correct response
   
  var  percentage=Math.round((tcorrect/(possibleCorrect||1))*100);//target click and miss to click
  console.log("percent: "+percentage);
  var falseclick= Tofalse-tcorrect;//false alarm
 
  if (percentage<10){
    var result=10;
  }else if(percentage>10 && percentage<40){
         var result=Math.round(percentage-falseclick/4);
  }else{
         var result=Math.round(percentage-falseclick/2);
  }
  
document.querySelector("#score").innerHTML=result;
},100);



},time*trials+6100);










setTimeout(()=>{


document.querySelector("#last").style.display="flex";
document.querySelector(".thescore").style.display="block";

    
},time*trials+6300);



//////////////////after round//////////////////////////////////////////////
   document.querySelector(".decrease").addEventListener("click",function(){
    if (level==1){
        localStorage.setItem("again", 1); 
    }else{
    localStorage.setItem("again", level-1); // or sessionStorage.setItem()
    }
    localStorage.setItem("pot",3);
    window.location.reload();
 
    });
    
     
    document.querySelector(".increase").addEventListener("click",function(){
      if(level==25){
        localStorage.setItem("again", 25);
      }else{
         localStorage.setItem("again", level+1); // or sessionStorage.setItem()
      }
       localStorage.setItem("pot",3);
       window.location.reload();
     
    });
    document.querySelector(".back").addEventListener("click",function(){
      window.location.href = "./index.html"; // replace with your target page

    });
  
