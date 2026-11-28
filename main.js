const movie=document.getElementById('movie');

const container=document.querySelector('.container');

const seats = document.querySelectorAll('.row .seat:not(.occupied)');

const count=document.getElementById('count');

const total=document.getElementById('total');

const nameOfMovie=document.getElementById('movieName');




let moviePrice = +movie.value;
let movieName = movie.options[movie.selectedIndex].text;

movie.addEventListener('change',e=>{
moviePrice=+e.target.value;
movieName = movie.options[movie.selectedIndex].text;

upadateTotalAndCount();

})

function upadateTotalAndCount(){

const selectedSeats=document.querySelectorAll('.row .seat.selected');

const indexOfSeat=[...selectedSeats].map(seat=>[...seats].indexOf(seat));

console.log(indexOfSeat);



localStorage.setItem('selectedSeats',JSON.stringify(indexOfSeat));

const selectedSeatsCount=selectedSeats.length;

count.innerText=selectedSeatsCount;

total.innerText=moviePrice*selectedSeatsCount;

nameOfMovie.innerText=movieName;






}






container.addEventListener('click',e=>{

if(e.target.classList.contains('seat')&&!e.target.classList.contains('occupied')){

    e.target.classList.toggle('selected');
}

upadateTotalAndCount();






})