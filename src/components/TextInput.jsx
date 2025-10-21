const TextInput = ({name, value, label, onChange, placeholder}) => {
    return ( 
        <div className="w-50% ml-50 mr-50">
            <label className="mb-5 block font-semibold" htmlFor="title">{label}</label>
            <input
            placeholder={placeholder}
            className="w-full p-2 border rounded-lg"
            name={name}
            value={value}
            onChange={onChange}
            />
        </div>
     );
}
 
export default TextInput;