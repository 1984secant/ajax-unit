let xhr = new XMLHttpRequest();
xhr.open("GET", "missing.json");
xhr.onload = function(){
    console.log(xhr.status);
    console.log(xhr.responseText);
}
xhr.onreadystatechange = function(){
    console.log(xhr.readyState);
}


xhr.send();

let dogRequest = new XMLHttpRequest();
dogRequest.open("GET","https://dog.ceo/api/breeds/image/random");
dogRequest.onload = function(){
    console.log(dogRequest.status);
    console.log(dogRequest.responseText);
}
dogRequest.send();