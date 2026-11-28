import {MdCheck} from "react-icons/md";
import './checkbox.scss';
const Checkbox = ({className, isChecked, name, title, text, ...props}) => {

    return (
        <label className={`checkbox ${className ? className : ''}`} title={title}>
            <input type="checkbox" className="checkbox__input" name={name} checked={isChecked} {...props}  />
                <span className="checkbox__fake">
                   {isChecked && <MdCheck className="checkbox__icon" aria-hidden="true"/>}
                </span>
                {text && <span className="checkbox__text">{text}</span>}
        </label>
    )
}

export default Checkbox;