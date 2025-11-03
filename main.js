let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let fishing = document.querySelector('.Fishing');
window.onscroll = function(){
    let value = window.scrollY;

    stars.style.left = value +"px";
    moon.style.top = value *4 +'px';
    mountains3.style.top = value *2 +'px';
    mountains4.style.top = value *1.5 +'px';
    river.style.top = value +'px';
    boat.style.left = value *3 +'px';
    fishing.style.fontSize = value +'px';
    if(window.scrollY >=67) {
       fishing.style.fontSize = 67 +'px';
       fishing.style.position = 'fixed';
       if(window.scrollY >= 219.5) {
         fishing.style.display = 'none';
    }else {
         fishing.style.display = 'block';  
    }
}
    if(window.scrollY >= 119){
        document.querySelector('.main').style.background = 'linear-gradient(#87CEFA,#ffffff)';
    }else{
        document.querySelector('.main').style.background = 'linear-gradient(#1a1a2e,#000000)';

    
   }
};