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

let playlistRequest = new XMLHttpRequest();
playlistRequest.open("GET", "playlist.json");
playlistRequest.onload = function(){
    let playlist = JSON.parse(playlistRequest.responseText);
    console.log(playlist.length);
    console.log(playlist[0].title);
    console.log(playlist[1].artist);
    console.log(playlist[playlist.length-1].title);
    console.log(playlist[0].minutes + playlist[1].minutes);
}
playlistRequest.send();

let teamRequest = new XMLHttpRequest();
teamRequest.open("GET", "team.json");
teamRequest.onload = function(){
    let team = JSON.parse(teamRequest.responseText);
    console.log(team.teamName);
    console.log(team.coach.yearsCoaching);
    console.log(team.players[0].name);
    console.log(team.players[2].position);
    console.log(team.coach.name);
    console.log(team.players.length);
    console.log(team.players[3].number);


}
teamRequest.send();

let menuRequest = new XMLHttpRequest();
menuRequest.open("GET", "menu.json");
menuRequest.onload = function(){
    let menu = JSON.parse(menuRequest.responseText);
    console.log(menu.date);
    console.log(menu.items[1].item);
    console.log(menu.items[0].price + menu.items[2].price);
    // console.log(menuRequest.status); , logs as 404 not found



}
menuRequest.send();

//check
/*
no errors
every log DOESNT HAVE A LABEL BECAUSE I FORGOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT
no comments for tasks
Hi
playlist shhows 4 songs not 5


*/