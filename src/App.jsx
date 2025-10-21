import { useState } from "react";
import TextInput from "./components/TextInput";
import OptionsInput from "./components/OptionsInput";
import NoteList from "./components/NoteList";



const App = () => {

  const [notes, setNotes] = useState([])

  const [formData, setFormData]= useState({
    title : "",
    category : "Sport",
    priority : "Medium",
    description : "",
  })

  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleChange = (event) => {
    setFormData({
       ...formData,
      [event.target.name] : event.target.value,
    });
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    //Validazione
    if ( formData.title === "" || formData.description === "") return ;

    //Nuova note
    const newNote ={id : Date.now(), ...formData};
    setNotes([...notes, newNote]);

    //Reset formData
    setFormData({
      title : "",
      category : "Sport",
      priority : "Medium",
      description : "",
    })

  }

  return (  
    <div
    className="h-screen"
    >
        <div>
          <h1 className=' w-10% text-3xl font-bold text-center text-blue-400 mb-10 tracking-wide mt-8'>
        ToDoList
      </h1>
        </div>
        <button 
        className="block mx-auto mt-8 mb-8 bg-blue-400 text-white py-2 rounded-lg cursor-pointer hover:text-black"
        onClick={() => setIsFormVisible(!isFormVisible)}
        >
        {isFormVisible ? "👀​​ Hide Note" : "📝 Create Note"}
      </button>
      {isFormVisible ? (
    <form onSubmit={handleSubmit}>
      <div>
        <TextInput 
        name="title"
        label="Title"
        placeholder="Write a title here"
        value={formData.title}
        onChange={handleChange}
        />
      </div>

      <div className="mt-8">
          <OptionsInput 
          name="priority"
          label="Priority"
          value={formData.priority}
          onChange={handleChange}
          options={[
        {value: "High", label: "🟥 High"} ,
        {value: "Medium", label : "🟨 Medium"},
        {value: "Low", label : "​🟩​ Low"},
    ]}
          />
      </div>

        <div className="mt-8">
          <OptionsInput 
          name="category"
          label="Category"
          value={formData.category}
          onChange={handleChange}
          options={[
            {value : "Sport", label : "🏄​ Sport"},
            {value : "Music", label : "🎼​ Music"},
            {value : "Homeworks", label : "🏡​ Homeworks",}
          ]}
          />
        </div>

        <div className="mt-8">
          <TextInput
        name="description"
        label="Description"
        placeholder="Write a description here"
        value={formData.description}
        onChange={handleChange}
        />
      </div>

          <button 
          className="block mx-auto mt-8 mb-8 bg-blue-400 text-white py-2 rounded-lg cursor-pointer hover:text-black"
          >
            Add Note
          </button>

    </form>
    ) : null}

          <NoteList 
          notes={notes}
          isFormVisible={isFormVisible}
          />

    </div>

   );
}


export default App;