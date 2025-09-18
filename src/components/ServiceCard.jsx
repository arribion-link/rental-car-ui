
const ServiceCard = (Prop) => {
  return (
    <div className='services-card'>
        <div className="service-image">
            <img
                src={Prop.imgUrl}
                alt={Prop.Service}
            />
          </div>
          <div>
              <h2>{ Prop.Service }</h2>
              <p> { Prop.description } </p>
              <button>Learn More</button>
          </div>
    </div>
  )
}

export default ServiceCard
