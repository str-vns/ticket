import { MoviesData } from "../types/movies";

interface MovieProps {
  key: number;
  title: string;
  details: string;
  image: string;
}

const Cards: React.FC<MovieProps> = ({ title, details, image }) => {
  return (
    <div className="relative w-[350px] h-[500px] overflow-hidden rounded-3xl group">
      <figure className="w-full h-full">
        <img
          src={`${image}`}
          alt="Shoes"
          className="w-full h-full object-cover transition-all duration-500 group-hover:opacity-40"
        />
        <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-black/70 to-transparent text-white p-4 group-hover:opacity-0 transition-opacity duration-500">
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <h2 className="text-2xl font-semibold mb-2 text-center">{title}</h2>
          <p className="text-sm text-center w-3/4">{details}</p>
          <div className="card-actions justify-end mt-5">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </figure>
    </div>
  );
};

export default Cards;
