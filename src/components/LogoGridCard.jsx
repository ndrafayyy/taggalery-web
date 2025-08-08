// src/components/LogoGridCard.jsx
const LogoGridCard = ({ logos }) => {
  return (
    <div className="grid grid-cols-4 gap-4 p-4 bg-white border rounded-lg shadow-lg">
      {logos.map((logo, idx) => (
        <div
          key={idx}
          className="flex items-center justify-center p-2 border rounded bg-gray-50"
        >
          <img
            src={logo}
            alt={`Logo ${idx}`}
            className="h-12 object-contain"
          />
        </div>
      ))}
    </div>
  );
};

export default LogoGridCard;
