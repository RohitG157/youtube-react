const Button = ({ title, selected }) => {
  return (
    <button
      type="button"
      className={`py-2 my-2 px-4 rounded-xl mr-3 text-sm font-semibold ${
        selected ? "bg-black text-white" : "bg-gray-200"
      }`}
    >
      {title}
    </button>
  );
};

export default Button;
