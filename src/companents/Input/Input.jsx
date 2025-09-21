import "./style.css";

const Input = (props) => {
  return (
    <div className="input">
      <input
        onChange={props.onChange} 
        value={props.value} 
        type={props.type}
        placeholder={props.pl} 
      />
    </div>
  );
};

export default Input;
