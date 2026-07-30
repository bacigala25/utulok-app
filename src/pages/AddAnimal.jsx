//IMPORTS
import { useState } from "react";
import Datalist from "../components/Datalist";

//Constants
const datalistId = "druh";

//Component
const AddAnimal = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [type, setType] = useState("");
  const [animals, setAnimals] = useState([]);
  const [editingId, setEditingId] = useState(null);

  //CRUD funkcions

  const handleSubmit = () => {
    // Kontrola, aby se neukládalo úplně prázdné zvíře
    if (!name || !age || !type) {
      alert("Prosím vyplňte všechny údaje");
      return;
    }

    if (editingId) {
      setAnimals(
        animals.map((animal) =>
          animal.id === editingId ? { ...animal, name, age, type } : animal,
        ),
      );
      setEditingId(null);
    } else {
      const newAnimal = { id: Date.now(), name, age, type };

      setAnimals([...animals, newAnimal]);
    }

    // Úspěšně uloženo: Resetujeme formulář i stav chyb

    setName("");
    setAge("");
    setType("");
  };
  const deleteAnimal = (IdtoDelete) => {
    setAnimals(animals.filter((animal) => animal.id !== IdtoDelete));
  };

  const editAnimal = (animal) => {
    setName(animal.name);
    setAge(animal.age);
    setType(animal.type);
    setEditingId(animal.id);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Pridat Zviera</h1>

      <div className="flex flex-col">
        <input
          type="text"
          placeholder="meno zvierata"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="2"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="vyberte rasu"
          list={datalistId}
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 rounded"
        />

        <Datalist id={datalistId} />

        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded ml-2"
        >
          {editingId ? "Uložiť zmeny" : "Pridať zviera"}
        </button>
      </div>

      {animals.map((animal) => (
        <div key={animal.id}>
          {animal.name} - {animal.type} - {animal.age}
          <button
            onClick={() => deleteAnimal(animal.id)}
            className="bg-red-400 text-white px-5 rounded"
          >
            Zmazat
          </button>
          <button
            onClick={() => editAnimal(animal)}
            className="bg-green-500 text-white px-5 rounded ml-2"
          >
            Upraviť
          </button>
        </div>
      ))}
    </div>
  );
  
};

export default AddAnimal;
