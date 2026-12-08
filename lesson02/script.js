function first(){
    console.log("Hi");
}

function second(){
    console.log("you just wasted");
}

function third(){
    console.log("3 seconds.");
}

setTimeout(first,1000);
setTimeout(second,2000);
setTimeout(third,3000);


// exit ticket
/*
1. asynchronous javascript and xml
2. lets a page update without refreshing the whole thing
3. pro :: easy to read ; con :: takes longer due to everything running one thing at a time
*/