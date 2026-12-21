const promoActive = Math.random() > 0.7;

/* logical AND -------------------------------------*/
const PromoBanner = () =>
  promoActive && (
    <div className="mt-4 p-4 bg-yellow-100 border-l-4 border-yellow-600">
      <p className="text-yellow-800 font-medium">
        Limited offer — free extra shot with any latte!
      </p>
    </div>
  );

export default PromoBanner;
