var intervalID = null;
var isRunning = false;

function generateNumber() {
    if (!isRunning) {

        intervalID = setInterval(() => {
            for (let i = 1; i <= 5; i++) {
                let random = Math.floor(Math.random() * 100) + 1;
                document.getElementById("n" + i).innerHTML = random;
            }
        }, 100);

        document.getElementById("btn").innerHTML = "Stop";
        isRunning = true;

    } else {
        clearInterval(intervalID);
        document.getElementById("btn").innerHTML = "Start";
        isRunning = false;
    }
}
