import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';


const ref = {
    form: document.querySelector('.event-form'),
    dateInput: document.querySelector('.js-date-input'),
    eventList: document.querySelector('.event-list'),
}


const fp = flatpickr('.js-date-input', {
  enableTime: true,
  time_24hr: true,
  dateFormat: 'Y-m-d H:i',
minDate: new Date().fp_incr(1),
});


ref.form.addEventListener('submit', onSubmit);

function onSubmit(e) {
    e.preventDefault();
    
    const formDate = new FormData(e.target);

    const title = formDate.get('title').trim();
    const date = formDate.get('data');
    console.log(title);
    console.log(date);
    
    if (title === "" || date === "") {
        alert(`Додайте подію будь ласка`);
}
       
}


//||