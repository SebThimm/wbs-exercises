const Services = () => {
  return (
    <section className="services">
        <h2>Our programs</h2>
        <div className="services__grid">
            <article className="service-card" style={{ borderTopColor: "#c6ff00" }}>
                <h3>Group classes</h3>
                <p className="service-card__text">Locus iste per novem verbum tuum</p>
            </article>
            <article className="service-card" style={{ borderTopColor: "#ff6b00" }}>
                <h3>Personal Training</h3>
                <p className="service-card__text">Locus iste per novem verbum tuum</p>
            </article>
            <article className="service-card" style={{ borderTopColor: "#00e5ff" }}>
                <h3>Nutrition</h3>
                <p className="service-card__text">Locus iste per novem verbum tuum</p>
            </article>
        </div>
    </section>
  );
};

export default Services;