function updateCountdown() {// This function will be called every second to update the countdown
    const currentDate = new Date();
    const targetDate = new Date('2025-09-14T11:00:00');
    const differnce = targetDate - currentDate;
    console.log(differnce);
    const days = Math.floor(differnce / (1000 * 60 * 60 * 24));
    const hours = Math.floor((differnce % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((differnce % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((differnce % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('minutes').innerText = minutes;
    document.getElementById('seconds').innerText = seconds;

    if( differnce < 0 ) { clearInterval(interval);
        document.getElementById('Countdown').innerHTML = "Countdown Finished!";
     }
}

const interval = setInterval(updateCountdown, 1000);