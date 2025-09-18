import ServiceCard from "../ServiceCard"

const Services = () => {
  return (
      <section className="services-section">
          <h1>Our Services</h1>
          <div className="services-container">   
            <ServiceCard />
            <ServiceCard />
            <ServiceCard />
            <ServiceCard />
          </div>
    </section>
  );
}

export default Services
