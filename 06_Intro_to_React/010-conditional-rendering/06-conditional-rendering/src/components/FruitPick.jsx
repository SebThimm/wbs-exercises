/* ternary -----------------------------------------*/
const FruitPick = () => {
  const isStrawberry = Math.random() > 0.5;
  return (
    <p className="text-gray-700">
      Today’s random fruit is
      <span
        className={`"font-semibold" 
          ${isStrawberry ? 'text-red-500' : 'text-yellow-500'}`}
      >
        {isStrawberry ? '🍓 Strawberry' : '🍌 Banana'}
      </span>
    </p>
  );
};

export default FruitPick;
