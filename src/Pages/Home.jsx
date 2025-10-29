import NavBar from "../components/ui/NavBar"

import Services from "../components/sections/Services"

const Home = () => {
  return (
    <>
      <NavBar />
      <main>
        <>
          <section className="hero-background-container">
            <div>
              <h1></h1>
              <p></p>
              <div>
                <button>Get Started</button>
                <button>Get Started</button>
              </div>
            </div>
          </section>
          <Services />
        </>
        <section>
          <h1>Why Choose Us</h1>
          <p>
            At QuickWheels we pride ourselves in delivering extensive services
            to fulfill all of your needs with fast rate customer car.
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

      <footer></footer>
    </>
  );
}

export default Home
