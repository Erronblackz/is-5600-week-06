const Button = ({ text, handleClick, disabled }) => {
  return (
    <button
      className="pa3 ma2 br2 bg-black white"
      onClick={handleClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;
