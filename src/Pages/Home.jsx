import NavBar from "../components/NavBar"
import Hero from "../components/sections/Hero"
import Services from "../components/sections/Services"

const Home = () => {
  return (
    <>
      <NavBar />
      <main>
        <>
          <Hero />
          <Services />
        </>
      <section>
        <h1>Why Choose Us</h1>
        <p>
          At QuickWheels we pride ourselves in delivering extensive services to
          fulfill all of your needs with fast rate customer car.
        </p>
          <div className="our-speciality-container">
            <div>
              <img src="../assets/hero.jpg" alt="" />
            </div>
            <div>
              <div className="speciality-card">
                <img src="" alt="" />
                <div>
                  <h2>Easy Online Booking</h2>
                </div>
              </div>
              <div className="speciality-card">
                <img src="" alt="" />
                <div>
                  <h2>Professional Drivers</h2>
                </div>
              </div>
              <div className="speciality-card">
                <img src="" alt="" />
                <div>
                  <h2>Variety of Cars Brands</h2>
                </div>
              </div>
              <div className="speciality-card">
                <img src="" alt="" />
                <div>
                  <h2>Online Payment</h2>
                </div>
              </div>
            </div>
        </div>
      </section>
      </main>

      <footer>

      </footer>

    </>
  );
}

export default Home
