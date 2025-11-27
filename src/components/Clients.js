import React from "react";
// import "./Clients.css";

const Clients = () => {
  const clientLogos = Array(15)
    .fill(null)
    .map((_, index) => ({
      id: index + 1,
      logo: "https://via.placeholder.com/150x80/cccccc/666666?text=Client+Logo",
    }));

  return (
    <section className="clients" id="clients">
      <div className="container">
        <h2>Our Clients</h2>
        <div className="clients-grid">
          {clientLogos.map((client) => (
            <div key={client.id} className="client-logo">
              <img src={client.logo} alt={`Client ${client.id}`} />
            </div>
          ))}
        </div>
        <div className="view-more">
          <button className="view-more-btn">View More</button>
        </div>
      </div>
    </section>
  );
};

export default Clients;

