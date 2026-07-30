const breeds = [
  "Mainská mývalia",
  "Britská krátkosrstá",
  "Britská dlhosrstá",
  "Perzská",
  "Sibírska",
  "Ragdoll",
  "Bengálska",
  "Ruská modrá",
  "Nórska lesná",
  "Sfinga",
  "Siamská",
  "Barmská",
  "Burmilla",
  "Bombajská",
  "Himalájska",
  "Exotická krátkosrstá",
  "Americká krátkosrstá",
  "Americká drsnosrstá",
  "Munchkin",
  "Scottish Fold",
  "Scottish Straight",
  "Devon Rex",
  "Cornish Rex",
  "Selkirk Rex",
  "Laperm",
  "Turecká angora",
  "Turecký van",
  "Havanská",
  "Orientálna krátkosrstá",
  "Orientálna dlhosrstá",
  "Peterbald",
  "Korat",
  "Ocicat",
  "Somálska",
  "Abyssínska",
  "Tonkinská",
  "Singapurská",
  "Chartreux",
  "Snowshoe",
  "Toyger",
  "Egyptská mau",
  "Kurilský bobtail",
  "Japonský bobtail",
  "Mekongský bobtail",
  "Manx",
  "Cymric",
  "Balinézska",
  "Neva Masquerade",
  "Cejlónska",
  "Savannah"
];

const Datalist = () => {
  return (
    <datalist id="druh">
        {breeds.map((breed) => (
            <option key={breed} value={breed} />
        ))}
    </datalist>    
  )
}

export default Datalist