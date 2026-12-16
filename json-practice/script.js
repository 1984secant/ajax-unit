//task 1
let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function(){
    let profile = JSON.parse(profileRequest.responseText);
    console.log("Name : " + profile.name + ", grade 12")
    console.log("is a senior? : " + profile.isSenior + " that [he] is a senior.");
    console.log("second favorite food is : " + profile.favoriteFoods[1]);
    console.log("how many favorite foods: " + profile.name + " listed " + profile.favoriteFoods.length + " favorite foods.");
}

profileRequest.send();

//task2
let playlistRequest = new XMLHttpRequest();
playlistRequest.open("GET", "playlist.json");
playlistRequest.onload = function(){
    let playlist = JSON.parse(playlistRequest.responseText);
    console.log("how many songs : " + playlist.length);
    console.log("title of first song : " + playlist[0].title);
    console.log("artist who made the second song : " + playlist[1].artist);
    console.log("title of the last song : " + playlist[playlist.length-1].title);
    console.log("total number of minutes of the first and second song : " + (playlist[0].minutes + playlist[1].minutes));
}
playlistRequest.send();

//task3
let teamRequest = new XMLHttpRequest();
teamRequest.open("GET", "team.json");
teamRequest.onload = function(){
    let team = JSON.parse(teamRequest.responseText);
    console.log("team name : " + team.teamName);
    console.log("how many years the coach has been coaching : " + team.coach.yearsCoaching);
    console.log("name of the first player : " + team.players[0].name);
    console.log("position of the third player : " + team.players[2].position);
    console.log("coach's name : " + team.coach.name);
    console.log("how many players there are : " + team.players.length);
    console.log("last players number : " + team.players[3].number);


}
teamRequest.send();

//task4
let menuRequest = new XMLHttpRequest();
menuRequest.open("GET", "menu.json");
menuRequest.onload = function(){
    let menu = JSON.parse(menuRequest.responseText);
    console.log("day of the week : " + menu.date);
    console.log("name of the second item : " + menu.items[1].item);
    console.log("total price of first and third items : " + (menu.items[0].price + menu.items[2].price));
    // console.log(menuRequest.status); , logs as 404 not found when i change the file name



}
menuRequest.send();

//task 5
let newSong = 
{
    "name" : "ひみつの2人",
    "artist" : "Midori",
    "minutes" : 3.27,
    "explicit" : false
}
console.log(JSON.stringify(newSong));

//check
/*
no errors
every log has a label
no comments for tasks
everything works fine
playlist shhows 4 songs not 5


*/

/* pickle ticket
1. JSON.parse(x.responseText)
2. team.players[2].position
3. gave a 404 meaning that there was an error!!!!!!!!!!!!!!!!!!!!!!!!
*/