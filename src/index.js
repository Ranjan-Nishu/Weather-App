
var API_KEY = '83ab4257a10d686bb54f3abb37c57921';

function LoadWeatherData(){
   var cityName = document.getElementById("txtCity").value;
   fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`)
   .then(function(response){
      return response.json();
   })
   .then(function(data){
     document.getElementById("lblCity").textContent = data.name;
     document.getElementById("lblTemp").innerHTML = `${data.main.temp}&deg; C`;
     document.getElementById("lblDescription").innerHTML = data.weather[0].description.toUpperCase();
   })
}
function SearchClick(){
   LoadWeatherData();
}