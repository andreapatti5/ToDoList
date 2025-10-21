const OptionsInput = ({name, value, label, onChange, options}) => {

    return ( 
        <div classame="w-50% ml-50 mr-50">
            <label htmlFor="priority" className="ml-50 mb-5 block font-semibold">{label}</label>
            <select
            name={name}
            className="w-50% ml-50 mr-50 p-2 border rounded-lg"
            value={value}
            onChange={onChange}
            >
                {options.map((option) =>
                <option key={option.value} value={option.value}>{option.label}</option>
                )}
            </select>
        </div>
     );
}
 
export default OptionsInput;