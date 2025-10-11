import { defineStore } from "pinia";
import { ref } from "vue";

export const usePhonebookStore = defineStore('phonebook', () => {
  const persons = ref([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])

  const generateId = () => {
    const id = Math.max(...persons.value.map(p => p.id)) + 1
    return id
  }

  function addPerson(name: string, number: string) {
    const dup = persons.value.some(p => p.name === name);
    if (dup) {
      alert(`${name} is already added to phonebook!`);
      return
    }
    const id = generateId();
    const newPerson = { name, number, id };
    persons.value.push(newPerson);
    console.log(persons.value);
  }
  return { persons, addPerson}
})
