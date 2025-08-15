import { useNavigate } from "react-router-dom";

type ButtonProps = {
  className?: string;
  disabled: boolean;
  to: string;
  children: React.ReactNode;
};

const Button = ({ className, disabled, to, children }: ButtonProps) => {
    const navigate = useNavigate()
    
    return (
        <button disabled={disabled} className={ `px-4 py-2 cursor-pointer transition-colors text-white font-bold rounded-lg ` +
        `${disabled ? "bg-gradient-to-r from-indigo-300 to-sky-300" : "bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"}` + 
        `${className ? className : ""}`}
        onClick={() => {
            navigate(to)
        }}>
            {children}
        </button>
    )
}

export default Button