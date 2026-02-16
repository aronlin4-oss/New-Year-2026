const audioShape = document.getElementById('audioShape');
const myAudio = document.getElementById('myAudio');
const myImage = document.getElementById('myImage');

if (audioShape && myAudio && myImage) {
    audioShape.addEventListener('click', () => {
        // Play audio
        myAudio.play();
        console.log("Audio played!");

        document.body.style.backgroundImage = `url(${myImage.src})`;
    	document.body.style.backgroundSize = "cover";
    	document.body.style.backgroundPosition = "center";
    	document.body.style.backgroundRepeat = "no-repeat";
    });
}
