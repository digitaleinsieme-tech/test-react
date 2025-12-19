import { useReducer } from 'react';

function FormR() {

   const formReducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FIELD":
      return {
        ...state,
        [action.field]: action.value
      };

    case "RESET_FORM":
      return {
        name: "",
        email: ""
      };

    default:
      return state;
  }
};



const [formState, dispatchFormState] = useReducer(
    formReducer,
    { name: "Tuo nome", email: "tua mail" }
  );

  const handleForm = (field, value) => {
    dispatchFormState({
      type: "CHANGE_FIELD",
      field,
      value
    });
  };

  const resetForm = () => {
    dispatchFormState({ type: "RESET_FORM" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form inviato con successo', formState)

  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label><br />
        <input
          type="text"
          id="name"
          value={formState.name}
          onChange={(e) => handleForm("name", e.target.value)}
        /><br /><br />

        <label htmlFor="email">Email</label><br />
        <input
          type="text"
          id="email"
          value={formState.email}
          onChange={(e) => handleForm("email", e.target.value)}
        /><br /><br />

        <button type="button" onClick={resetForm}>
          Reset
        </button>

        <button type="submit">
          Invia
        </button>



      </form>

      <p>Nome: {formState.name} <br/> email: {formState.email}</p>
    </div>
  );
}



export default FormR