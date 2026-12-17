const MenuPreview = () => {
  const menu = [
    { name: 'Vanilla Latte', price: '$4.20' },
    { name: 'Espresso Shot', price: '$2.50' },
    { name: 'Cold Brew', price: '$4.00' },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10 text-brown-800">
        Customer Favourites
      </h2>
      <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-3 px-6">
        {menu.map((item) => (
          <div
            key={item.name}
            className="p-6 bg-white rounded-lg shadow text-center space-y-2"
          >
            <p className="text-xl font-semibold text-brown-800">{item.name}</p>
            <p className="font-medium text-yellow-700">{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuPreview;
