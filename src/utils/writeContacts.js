import { PATH_DB } from '../contants/contants.js';
import fs from 'node:fs/promises';

export const writeContacts = async updatedContacts => {
  try {
    await fs.writeFile(PATH_DB, JSON.stringify(updatedContacts, null, 2));
  } catch (error) {
    console.error('Error write file:', error);
  }
  // try {
  //   const writeDB = JSON.stringify(updatedContacts, null, 2);
  //   await fs.writeFile(PATH_DB, writeDB);
  // } catch (err) {
  //   console.error('Error:', err);
  // }
};
// writeContacts();
//У файлі src/utils/writeContacts.js опишіть утилітну функцію writeContacts.
//  Вона має записувати дані у файл src/db/db.json.
// Функція повинна коректно приймати дані як параметр та
// забезпечувати правильний запис даних у файл.
