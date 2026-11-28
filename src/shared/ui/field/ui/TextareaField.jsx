import './field.scss';

const TextareaField = (props) => {
    const {
        label,
        error,
        name = "",
        ...otherProps
        // onChange,
        // rows = 5,
        // placeholder = "",
        // autoComplete,
        // value,

    } = props;

    return (
        <div className="field">
            <label className="field__label" htmlFor={name}>{label}</label>
            {error && <p className="field__error">{error}</p>}
            <textarea
                className="field__input field__input--textarea"
                name={name}
                id={name}
                {...otherProps}
                // onChange={onChange}
                // placeholder={placeholder}
                // autoComplete={autoComplete}
                // value={value}
                // rows={rows}
            ></textarea>

        </div>
    )
}

export default TextareaField;