const Card = ({ name, imageUrl, age }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="p-4">
        <img
          src={imageUrl}
          alt="Team working together"
          className="h-40 w-full object-cover"
        />
      </div>
      <div className="space-y-3 p-4">
        <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
        <p className="text-sm text-slate-600">Age: {age}</p>
      </div>
    </div>
  );
};

export default Card;
