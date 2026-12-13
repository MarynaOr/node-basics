import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  try {
    const data = await readContacts();
    data.pop();
    writeContacts(data);
  } catch (error) {
    console.error('Error remove last contact:', error);
  }
};

removeLastContact();

//У файлі src/scripts/removeLastContact.js опишіть функцію removeLastContact,
// яка видалятиме останній контакт з масиву, якщо в масиві є хоча б один елемент.

//Перевірити роботу функції можна виконавши команду npm run remove-last,
// яка буде виконувати код у файлі src/scripts/removeLastContact.js.
// У файлі src/db/db.json мають відбутися відповідні зміни.
