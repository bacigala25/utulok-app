
function AnimalCard({animal, onDelete, OnEdit}) {
  return (
    <div className="border p-3 rounded mt-2">4      {animal.name} - {animal.type} - {animal.age}5 6      <button7        onClick={() => onDelete(animal.id)}8        className="bg-red-400 text-white px-5 rounded ml-2"9      >10        Zmazať11      </button>12 13      <button14        onClick={() => onEdit(animal)}15        className="bg-green-500 text-white px-5 rounded ml-2"16      >17        Upraviť18      </button>19    </div>
  )
}

export default AnimalCard