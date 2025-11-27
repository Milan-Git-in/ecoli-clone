import React from "react";
import "./Events.css";

const Events = () => {
  const events = [
    {
      number: "01",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "BMW Awareness Program",
      date: "30 March, 2023",
      description:
        "BMW awareness program organized by E-Coli in association with CIMS Hospital and GPCB",
    },
    {
      number: "02",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "E-Waste",
      date: "24 March, 2023",
      description:
        "We are participating in the industrial outlook program and we got an award for excellence in environmental for e-waste recycling like solar panels etc.",
    },
  ];

  return (
    <section className="events" id="events">
      <div className="container">
        <h2>Our Latest Events</h2>
        <div className="events-grid">
          {events.map((event, index) => (
            <div key={index} className="event-card">
              <div className="event-number">{event.number}</div>
              <div className="event-image">
                <img src={event.image} alt={event.title} />
              </div>
              <div className="event-content">
                <h3>{event.title}</h3>
                <div className="event-date">{event.date}</div>
                <p>{event.description}</p>
                <button className="read-more-btn">Read More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;

