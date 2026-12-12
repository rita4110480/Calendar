import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';

const STORAGE_KEY = 'event-planner-items';


const ref = {
    form: document.querySelector('.event-form'),
    dateInput: document.querySelector('.js-date-input'),
    eventList: document.querySelector('.event-list'),
}

let events = loadEvents(STORAGE_KEY);

renderEvents(events);


const fp = flatpickr('.js-date-input', {
    enableTime: true,
    time_24hr: true,
    dateFormat: 'Y-m-d H:i',
    minDate: "today",
    //minDate: new Date().fp_incr(1),
});


ref.form.addEventListener('submit', onSubmit);
ref.eventList.addEventListener('click', onRomoveBtn);

function onSubmit(e) {
    e.preventDefault();
    
    const formDate = new FormData(e.target);
    
    const title = formDate.get('title').trim();
    const date = formDate.get('date');
    
    
    if (title === "" || date === "") {
        alert('Додайте подію будь ласка');
    }
    
    
    const newEvents = {
        id: Date.now(),
        title,
        date,
    }
    
    events.push(newEvents);
    renderEvents(events);
    
    saveEvents(STORAGE_KEY, events);
      
        e.target.reset();
    fp.clear();
    
}

function onRomoveBtn(event) {
    console.dir(event.currentTarget);

    if (event.target.nodeName !== 'BUTTON') {
        return;
    } 
    const btn = event.target;
    const eventId = btn.getAttribute('data-id');
    events = events.filter(({ id }) => id !== Number(eventId));
    renderEvents(events);
    saveEvents(STORAGE_KEY, events);

}


function createEventsMarkup(items) {
    if (items.length === 0) {
        return '<li class="event-item">Додайте нову подію</li>';
    } 
    return items.map(({ id, title, date }) =>
        `<li class="event-item">
    <h3>${title}</h3>
    <p>${date}</p>
    <button type='button' data-id=${id}></button>
    </li>`).join('');
}

function renderEvents(events) {
    ref.eventList.innerHTML = createEventsMarkup(events);
}

function saveEvents(key, date) {
    localStorage.setItem(key, JSON.stringify(date));
    
}

function loadEvents(key) {
    const saveDate = localStorage.getItem(key);
    
    if (!saveDate) {
        return [];
    }

    try {
        return JSON.parse(saveDate);
    } catch (error) {
        console.log('Сталася помилка під час парсу saveDate', error);
        return [];
    }
    
}
//чтобы события сохранялись после перезагрузки страницы мы вызываем функцию renderEvents первый раз внутри функции onSubmit  (чтобы функция вызывалась каждый раз при добавлении нового события) и потом второй раз после const events =... вверху кода чтобы события сохранялись после перезагрузки страницы

/*const id = btn.dataset.id;
const id = btn.getAttribute('data-id');
два способа получить значение атрибута

Практика: планувальник подій
Готові файли
• Текстове поле з ім’ям title для назви події.
• Текстове поле з ім’ям date і класом js-date-input для Flatpickr.
• Кнопка типу submit з текстом «Додати подію».
• Порожній список із класом event-list.

Файл main.js уже підключений до сторінки як модуль. На початку роботи знайди форму, поле дати та список подій за їхніми класами.

Налаштування календаря
У main.js знайди поле .js-date-input та передай його функції flatpickr.

Додай такі налаштування:

• Користувач може вибирати дату й час.
• Використовується 24-годинний формат.
• Формат значення — Y-m-d H:i.
• Не можна вибрати дату раніше за сьогодні.

Об’єкт події
Кожна подія повинна мати таку структуру:

{
  id: 1720000000000,
  title: ‘Консультація з ментором’,
  date: ‘2026-09-15 18:30’
}
Для створення унікального числового id використовуй Date.now().

Додавання подій
1. Прослуховуй подію submit на формі.
2. Скасуй стандартне перезавантаження сторінки.
3. Отримай значення полів title і date.
4. Прибери пробіли по краях назви події.
5. Якщо хоча б одне поле порожнє, покажи повідомлення і не додавай подію.
6. Створи об’єкт події та додай його до масиву events.
7. Збережи оновлений масив у локальному сховищі.
8. Повторно відобрази список.
9. Очисти форму та вибрану у Flatpickr дату.

Створення розмітки
У файлі main.js створи функцію createEventsMarkup(items).

Функція повинна:

• Отримувати масив подій.
• Створювати для кожної події елемент списку.
• Показувати назву, дату й кнопку «Видалити».
• Зберігати id події в data-id кнопки.
• Повертати один рядок із готовою розміткою.
• Показувати повідомлення, якщо масив порожній.

Використай цю функцію для заповнення .event-list.

Робота з локальним сховищем
У файлі main.js створи дві функції для роботи зі сховищем.

saveEvents(key, events)

• Отримує ключ і масив подій.
• Перетворює масив на JSON-рядок.
• Записує рядок у localStorage.

loadEvents(key)

• Отримує ключ.
• Читає значення з localStorage.
• Повертає порожній масив, якщо збережених даних немає.
• Перетворює JSON-рядок назад на масив.
• Використовує try...catch і повертає порожній масив, якщо JSON пошкоджений.

Під час запуску застосунку завантаж збережені події та одразу відобрази їх.

Використовуй ключ event-planner-items.

Видалення подій
1. Додай один обробник click на список .event-list.
2. Ігноруй натискання не на кнопку.
3. Прочитай id події з data-id натиснутої кнопки.
4. Створи новий масив без відповідної події за допомогою filter().
5. Запиши оновлений масив у localStorage.
6. Повторно відобрази список.

Перевірка роботи
• Flatpickr відкривається після натискання на поле дати.
• Не можна додати подію з незаповненими полями.
• Нова подія з’являється у списку.
• Подія видаляється відповідною кнопкою.
• Після оновлення сторінки список відновлюється.
• Пошкоджений JSON у сховищі не зупиняє роботу застосунку.
• У консолі немає необроблених помилок.*/