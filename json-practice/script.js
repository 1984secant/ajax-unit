let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function(){
    let profile = JSON.parse(profileRequest.responseText);
    console.log("Name : " + profile.name + ", grade 12")
    console.log( profile.isSenior + " that [he] is a senior.");
    console.log("second favorite food is " + profile.favoriteFoods[1]);
    console.log(profile.name + " listed " + profile.favoriteFoods.length + " favorite foods.");
}
profileRequest.send();