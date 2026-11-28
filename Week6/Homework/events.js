let explainer = document.getElementById("Speaker");


//Code used from Week6 events.js on ame220-asu.github.io
document.getElementById("clickEvent").addEventListener("click", function (event){
    const answer = prompt("Hiyas, wanna play Rock paper scissors? 1 for yes or 2 for no");

    if (answer == 1){
        let intValue = Math.floor((Math.random() * 3)) + 1;
        let userGuess = prompt("Great! lets play! 1 for rock, 2 for paper, 3 for scissors");
        alert(intValue + " " + userGuess);
        if((intValue == 1 && userGuess == 2) || (intValue == 2 && userGuess == 3) || (intValue == 3 && userGuess == 1)) {
            alert("Ready? Rock, Paper Scissors!");
            alert("Shoot! you won! well played");
            explainer.innerHTML ="I dare you to play me again, next time I wont lose!";
        }
        else if((intValue == 1 && userGuess == 3) || (intValue == 2 && userGuess == 1) || (intValue == 3 && userGuess == 2)) {
            alert("Ready? Rock, Paper Scissors!");
            alert("Haha! I beat you >:D");
            explainer.innerHTML ="Well that was fun! challenge me again if you dare!";
        }
        else if(intValue == userGuess) {
            alert("Ready? Rock, Paper Scissors!");
            alert("Wow! we tied!");
            explainer.innerHTML ="Cmon, lets go again, lets go again!";
        }
        else {
            alert("Thats not an option..");
            explainer.innerHTML ="Remember, you press 1 for Rock, 2 for paper, and 3 for scissors. Dont worry, I wont peek and cheat, Pinkie promise!";
        }
    }
    else if(answer == 2) {
        alert("Awww, thats too bad");
        explainer.innerHTML ="Well...Hope we get to play soon!";
    }
    else {
        alert("oh okay then");
        explainer.innerHTML ="I hope you know youre supposed to say 1 for yes and 2 for no...";
    }
})

document.getElementById("listOpener").addEventListener("click", function (event) {
  document.getElementById("nav").style.left = "0px";
});


document.getElementById("close").addEventListener("click", function (event) {
  let parent = document.getElementById("close").offsetParent.id;
  document.getElementById(parent).style.left = "-600px";
});

 document.addEventListener("keydown", function (event) {
    if (event.key == 'm' || event.key == 'M') {
        document.getElementsByClassName("viewModal")[0].style.display = "block";
    }
 })

 document.getElementById("closeTheModal").addEventListener("click", function (event) {
   document.getElementsByClassName("viewModal")[0].style.display = "none";
  });

  document.getElementById("randomBackground").addEventListener("click", function (event) {
    let backgroundValue = Math.floor(Math.random() * 10) + 1;
    explainer.innerHTML ="Oh I should let you know, if you didnt see anything change, thats because you rolled the same one, just letting you know!";
    

    switch(backgroundValue) {
        case 1:
            document.body.classList.toggle("color-one");
            break;
        case 2:
            document.body.classList.toggle("color-two");
            break;
        case 3:
            document.body.classList.toggle("color-three");
            break;
        case 4:
            document.body.classList.toggle("color-four");
            break;
        case 5:
            document.body.classList.toggle("color-five");
            break;
        case 6:
            document.body.classList.toggle("color-six");
            break;
        case 7:
            document.body.classList.toggle("color-seven");
            break;
        case 8:
            document.body.classList.toggle("color-eight");
            break;
        case 9:
            document.body.classList.toggle("color-nine");
            break;
        case 10:
            document.body.classList.toggle("color-ten");
            break;

    }

  });
