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

//exot tepclkrelok;dslgk[oewrgl[wg
/*
1. let xhr = new XMLHttpRequest();
2. xhr.send();
3. error
4. it s a property cus methods usually have the parenthesis
*/