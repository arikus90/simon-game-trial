var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern =[];
var userClickedPattern = [];
var started = false;
var level = 0;

function nextSequence() {
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level "+level);
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
   playSound(randomChosenColour);

}


$(".btn").on("click", function() { 
  var userChosenColour = this.id;
  userClickedPattern.push(userChosenColour);
  console.log(userClickedPattern);
  playSound(userChosenColour);
  animatePress(userChosenColour);
  checkAnswer(userClickedPattern.length - 1);

});



function playSound(name) {
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

function animatePress(currentColour){
$("#"+currentColour).addClass("pressed");
 setTimeout(function () {
    $("#"+currentColour).removeClass("pressed");
   }, 100);
}

$(document).keypress(function(){
if (!started) {
$("#level-title").text("Level "+level);
nextSequence();
started=true;
}
else{
0
}
});

function  checkAnswer(currentLevel){
if (gamePattern [currentLevel]=== userClickedPattern [currentLevel]) {
       console.log ("Success");
       if (userClickedPattern.length=== gamePattern.length){
         setTimeout(function () {
        nextSequence();
        }, 1000);
    }
}
else{
    playSound ("wrong");
    console.log("wrong");
    $("body").addClass("game-over");
     setTimeout(function () {
        $("body").removeClass("game-over");
        }, 200);
       $("#level-title").text("Game Over, Press Any Key to Restart");
       startOver();
       
}
}
function startOver(){
level = 0;
gamePattern = [];
started = false;
}