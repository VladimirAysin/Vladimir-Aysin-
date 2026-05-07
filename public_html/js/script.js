const EXCHANGE_RATE = 92.5; // 1 USD = 92.5 RUB
let conversionCount = 0;
const UNIQUE_ENTRIES = new Set();

/**
 * Функция проверки ввода
 * @param {Event} event - событие нажатия клавиши
 * @returns {boolean} - разрешить или запретить ввод символа
 * @throws {Error} - не выбрасывает исключений
 */
function validateInput(event) {
    const KEY = event.key;
    
    // Разрешаем только цифры, точку, минус (для отрицательных чисел) и backspace
    return /[0-9\.\-]/.test(KEY) || KEY === 'Backspace';
}

/**
 * Создает уникальный ключ для проверки дубликатов
 * @param {number} amount - сумма в долларах
 * @param {string} rubleAmount - сумма в рублях
 * @returns {string} - уникальный ключ в формате "сумма|рубли"
 * @throws {Error} - не выбрасывает исключений
 */
function createUniqueKey(amount, rubleAmount) {
    return `${amount}|${rubleAmount}`;
}

/**
 * Проверяет, есть ли уже такой перевод в истории
 * @param {number} amount - сумма в долларах
 * @param {string} rubleAmount - сумма в рублях
 * @returns {boolean} - true если дубликат, false если нет
 * @throws {Error} - не выбрасывает исключений
 */
function isDuplicate(amount, rubleAmount) {
    const key = createUniqueKey(amount, rubleAmount);
    return UNIQUE_ENTRIES.has(key);
}

/**
 * Основная функция конвертации валюты
 * @returns {void} - ничего не возвращает
 * @throws {Error} - не выбрасывает исключений, но показывает alert при ошибке
 */
function convertCurrency() {
    let amount = document.getElementById('amount').value;
    
    // Замена запятой на точку если была введена запятая
    amount = amount.replace(',', '.');
    amount = parseFloat(amount);
    
    if (isNaN(amount) || amount <= 0) {
        alert('Пожалуйста, введите корректную сумму');
        return;
    }

    const RUBLEAMOUNT = (amount * EXCHANGE_RATE).toFixed(2);
    
    // Проверка на дубликат
    if (isDuplicate(amount, RUBLEAMOUNT)) {
        alert('Данные уже занесены в таблицу');
        document.getElementById('amount').value = '';
        return;
    }
    
    // Добавляем в множество уникальных записей
    UNIQUE_ENTRIES.add(createUniqueKey(amount, RUBLEAMOUNT));
    
    conversionCount++;
    
    const DATA = new Date();
    const FORMATTEDDATE = DATA.toLocaleString('ru-RU', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });

    const TABLEBODY = document.querySelector('#conversion-table tbody');
    const NEWROW = document.createElement('tr');
    
    NEWROW.innerHTML = `
        <td>${conversionCount}</td>
        <td>${amount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} $</td>
        <td>${RUBLEAMOUNT.toLocaleString('ru-RU', {style: 'currency', currency: 'RUB'})}</td>
        <td>${EXCHANGE_RATE.toFixed(2)} руб/доллар</td>
        <td>${FORMATTEDDATE}</td>
    `;
    
    TABLEBODY.appendChild(NEWROW);
    document.getElementById('amount').value = '';
}