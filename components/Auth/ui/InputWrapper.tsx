type InputWrapperT = {
  htmlFor?: string;
  label: string;
  children: React.ReactNode;
};

const InputWrapper: React.FC<InputWrapperT> = (props) => {
  const { children, label, htmlFor } = props;

  return (
    <div className="flex flex-col gap-4">
      <label className="font-semibold" htmlFor={htmlFor}>
        {label}:
      </label>
      {children}
    </div>
  );
};

export default InputWrapper;
