function updateClock() {
    let date = new Date();
    let hour = date.getHours();
    let minute = date.getMinutes();
    let seconds = date.getSeconds();
    let month = date.getMonth();
    let today = date.getDate();
    let year = date.getFullYear();
    let period = date.getHours()>=12 ? 'PM' : 'AM';


    if (hour>=12) {
        hour = hour-12;

        if (hour===0) {
            hour=12
            
        }
        
    }


    hour = hour<10 ? '0'+ hour : hour;
    minute = minute<10 ? '0'+ minute : minute;
    seconds = seconds<10 ? '0'+ seconds : seconds;

    today = today<10 ? '0'+today : today;

    const monthNames=["January","Feburary","March","April","May","June","July","August","Sepetember","October","November","December",]


    document.querySelector('.hour').textContent=hour;
    document.querySelector('.minute').textContent=minute;
    document.querySelector('.seconds').textContent=seconds;
    document.querySelector('.period').textContent=period;
    document.querySelector('.month').textContent=monthNames[month];
    document.querySelector('.today').textContent=today;
    document.querySelector('.year').textContent=year;


    
}

setInterval(updateClock,1000);
updateClock();
