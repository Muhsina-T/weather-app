interface Props {
  city: string;
  setCity: React.Dispatch<React.SetStateAction<string>>;
  searchWeather: () => void;
}

const SearchBar = ({ city, setCity, searchWeather }: Props) => {
  return (
    <div className="flex gap-3 mb-8">
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 border rounded-lg px-4 py-3 outline-none"
      />

      <button
        onClick={searchWeather}
        className="bg-blue-500 text-white px-5 rounded-lg hover:bg-blue-600"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;