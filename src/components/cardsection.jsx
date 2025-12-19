import Card from './card';

function CardSection() {
  const cards = [
    {
      name: "Etna",
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5zrMw3oD_BdbaEhg_axbbg7HXLrN93C8LGg&s"
    },
    {
      name: "Duomo",
      src: "https://www.theworldofsicily.com/wp-content/uploads/2018/06/Duomo-di-Catania_anteprima.jpg"
    },
    {
      name: "Presentazione3",
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5zrMw3oD_BdbaEhg_axbbg7HXLrN93C8LGg&s"
    }
  ];

  const isLogged = true; // o prendi l’informazione dallo stato / contesto

  if (!isLogged) {
    return <p className="p-4 text-center">Devi effettuare il login per vedere i contenuti</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 justify-items-center">
      {cards.map((card) => (
        <Card key={card.name} name={card.name} src={card.src} />
      ))}
    </div>
  );
}

export default CardSection;
