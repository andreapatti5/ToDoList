const NoteList = ({notes, isFormVisible}) => {

    if (notes.length === 0) {
    return (
    <p className="text-center text-gray-500 m-10">{!isFormVisible ? "" : "No notes yet..."}</p>
    );
}
    return ( 
        <div className="space-y-4 block mx-auto mb-10 ml-80">
            {notes.map((note) => (
            <div 
            className="p-4 bg-white rounded-lg shadow-md border-l-4 m-8" 
            key={note.id}
            style={{borderLeftColor : note.priority === "High" ? "red" : note.priority === "Medium" ? "yellow" : "green"}}
            >
                <h1><strong>{note.title}</strong></h1>
                    <p><strong>Category : </strong>{note.category} </p>
                    <p><strong>Priority : </strong>{note.priority} </p>
                <h3>{note.description}</h3>
            </div>
            ))}
        </div>
     );
}
 
export default NoteList;