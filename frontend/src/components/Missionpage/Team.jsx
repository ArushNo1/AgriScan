import React from "react";

const teamMembers = [
  {
    name: "Arush Bodla",
    role: "Website Engineer",
    description: "Arush develops the platform's core features, ensuring a seamless user experience.",
  },
  {
    name: "Rhea Nirmal",
    role: "Design Engineer",
    description: "Rhea creates the user interface and experience, making sure it's intuitive and user-friendly.",
  },
  {
    name: "Rohit Rajakumar",
    role: "AI Engineer",
    description: "Rohit develops the AI algorithms that power our image analysis and insights.",
  },
  {
    name: "Brian Tay",
    role: "Backend Engineer",
    description: "Brian manages the server-side logic and database, ensuring smooth data flow.",
  },
];

const Team = () => {
  return (
    <div className="bg-bg-1 py-20 px-10 md:px-20">
      <h1 className="text-4xl font-bold text-center mb-10">Meet the Team</h1>
      <p className="text-lg text-center text-text-light max-w-3xl mx-auto mb-16">
        Our team is dedicated to empowering farmers with innovative AI solutions. Meet the people behind Agriscan.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md"
          >
            <h3 className="text-xl font-bold">{member.name}</h3>
            <p className="text-sm text-accent-2 font-semibold">{member.role}</p>
            <p className="text-sm text-text-light mt-2">{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;