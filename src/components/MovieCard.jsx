export default function MovieCard({ img, name }) {
  return (
    <div className="min-w-[150px] transform hover:scale-110 transition duration-200 cursor-pointer">
      <img src={img} alt={name} className="rounded-lg" />
    </div>
  );
}
