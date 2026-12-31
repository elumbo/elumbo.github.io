
var timesKnockedDown = 0;
const avatar1 = document.getElementById("avatar-1");
const avatar3 = document.getElementById("avatar-3");
const hit = document.getElementById("hit");
var firstImage = new Image();
 firstImage.onload = function () {
    setTimeout(exitLoadingScreen, 1000);
}

firstImage.src = "assets/mainavatar.png?random=1" + Math.random(3);
avatar3.src = "assets/mainavatar_3.png?random=1" + Math.random(3);
reloadSrc(hit);

function exitLoadingScreen(){
  fadeAndHideElement(document.getElementById("cover"));
  fadeAndHideElement(document.getElementById("loading-image"));
  avatar1.src = firstImage.src;
  setTimeout(enterIdle, 2500);
}

function fadeAndHideElement(element){
  element.classList.add("fade-in");
  fadeClass = document.querySelector('.fade-in');
  FadeStyle = getComputedStyle(fadeClass);

  secondsString = FadeStyle.animationDuration;
  seconds = secondsString.substring(0, secondsString.length - 1);
  miliseconds = seconds * 1000;
  setTimeout(function(){hideElement(element)}, miliseconds);
  
}

function hideElement(element){
  element.style.display = "none"; 
}
function avatarReturns(){
  const avatar3 = document.getElementById("avatar-3");
  const avatar1 = document.getElementById("avatar-1");
  avatar3.style.display="none";
  avatar1.style.display="block";
  reloadSrc(avatar3);
  
  setTimeout(enterIdle, 2000);
}

function enterIdle(){
  const avatar1 = document.getElementById("avatar-1");
  const avatar2 = document.getElementById("avatar-2");

  avatar1.style.display="none";
  avatar2.style.display="block";
}

function onAvatarClicked(){
  playHitAnimation(); 
  const avatar1 = document.getElementById("avatar-1");
  const avatar2 = document.getElementById("avatar-2");
  const avatar3 = document.getElementById("avatar-3");
  const avatarStun = document.getElementById("avatar-stun");
  
  avatar2.style.display="none";
  if(timesKnockedDown > 4)
     avatarStun.style.display="block";
  else
  {
    avatar3.style.display="block";
    reloadSrcAndCallback(avatar1, avatarReturns, 2000)
  }


}

function reloadSrcAndCallback(element, callback, msCallback){
  var src = element.src;
  var image = new Image();
  image.onload = function () {
    element.src = image.src;
    setTimeout(avatarReturns, 2000);
  }
  image.src = src + new Date().getTime();

}
function playHitAnimation(){
  timesKnockedDown = timesKnockedDown + 1;
  var hit = document.getElementById("hit");
  var x = event.clientX - (hit.width/2.3);
  var y = event.clientY - (hit.height/2.3);
  hit.style.position = 'absolute';
  hit.style.left = x + 'px';
  hit.style.top = y + 'px';
  reloadSrcAndDoubleCallback(hit, showHit, hideHit, 500);
}

function showHit() {
  var hit = document.getElementById("hit");
  hit.style.display = 'block';
}

function hideHit() {
  var hit = document.getElementById("hit");
  hit.style.display = "none";
}

function reloadSrc(element){
  var src = element.src;
  element.src = "";
  element.src = src + Math.random(3);
  var image = new Image();
    image.onload = function () {
      element.src = image.src;
    }
    // set the source of the new image to trigger the load 
    image.src = src + new Date().getTime();
}

function reloadSrcAndDoubleCallback(element, callbackAfterLoad, callbackAfterLoadWithWait, secondsBeforeCall){
  var src = element.src;
  element.src = "";
  element.src = src + Math.random(3);
  var image = new Image();
    image.onload = function () {
      element.src = image.src;
      callbackAfterLoad();
      setTimeout(callbackAfterLoadWithWait, secondsBeforeCall);
    }
    // set the source of the new image to trigger the load 
    image.src = src + new Date().getTime();
}
