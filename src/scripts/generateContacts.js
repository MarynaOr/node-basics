import { createFakeContact } from '../utils/createFakeContact.js';
import { writeContacts } from '../utils/writeContacts.js';
import { readContacts } from '../utils/readContacts.js';

const generateContacts = async number => {
  const contact = await readContacts();
  const generateContact = Array(number).fill(0).map(createFakeContact);

  try {
    // generateContact.push(contact);
    await writeContacts([...contact, ...generateContact]);
  } catch (error) {
    console.error('Error generate contact: ', error);
  }
  // const contact = await readContacts();
  // for (let i = 0; i < number; i++) {
  //   contact.push(createFakeContact());
  // }
  // try {
  //   await writeContacts(contact);
  // } catch (error) {
  //   console.error('Error generate contact: ', error);
  // }
};

generateContacts(2);

//У файлі src/scripts/generateContacts.js опишіть функцію
//  generateContacts. Вона має за допомогою функції
// createFakeContact, створювати передану кількість
// згенерованих контактів, а потім додавати їх до масиву
//  у файлі src/db/db.json і записувати їх назад у
// файл src/db/db.json.

//Переконайтесь, що ваша функція generateContacts коректно
//  додає нові контакти до вже існуючих. Тобто, якщо
//  масив був порожній, після виклику функції в ньому
// має бути передана кількість контактів, наприклад 5.
// Якщо контактів було 3 і у виклик передали 5, то після
// виклику функції їх має стати 8.

// Перевірити роботу функції можна виконавши команду
//  npm run generate, яка буде виконувати код
// у файлі src/scripts/generateContacts.js.
// У файлі src/db/db.json мають відбутися відповідні зміни.
