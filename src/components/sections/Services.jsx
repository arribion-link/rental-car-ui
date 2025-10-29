import ServiceCard from "../ui/ServiceCard"

const Services = () => {
  return (
    <section className="services-section">
      <h1>Our Services</h1>
      <div className="services-container">
        <ServiceCard
          imgUrl=""
          Service="Airport transfers"
          description="With additional wait time and flight tracking in case of delay. 
                  Our service is Optimized to make every airport transfer a breeze."
        />
        <ServiceCard
          imgUrl=""
          Service="Intercity trips"
                  description="Your streesfree solution for 
          travelling between cities with chauffeur all over the country."
        />
        <ServiceCard
          imgUrl=""
          Service="WEdding events"
          description="Our friendly, and attentive services combined with thorough attention to details ensure you can truly relax and ejoy your special day."
        />
        <ServiceCard
          imgUrl=""
          Service="Business Meeting"
          description="Focus on your meeting with your partners. Forget about the road and the car, which will distract your thoughts."
        />
      </div>
    </section>
  );
}

export default Services
