import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  const oneContact = await readContacts();
  const newContact = createFakeContact();

  writeContacts([...oneContact, newContact]);

  // const oneContact = await readContacts();
  // oneContact.push(createFakeContact());
  // try {
  //   await writeContacts(oneContact);
  // } catch (error) {
  //   console.error('Error add one contact:', error);
  // }
};

addOneContact();

//У файлі src/scripts/addOneContact.js опишіть функцію addOneContact.
// Вона має додавати до масиву у файлі src/db/db.json
// лише один згенерований контакт.
//  Забезпечте правильне додавання одного контакту до масиву,
//  збереження змін у файлі.

// Перевірити роботу функції можна виконавши команду npm run add-one,
//  яка буде виконувати код у файлі src/scripts/addOneContact.js.
//  У файлі src/db/db.json мають відбутися відповідні зміни.
