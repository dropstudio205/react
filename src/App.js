import './App.css';
import Evento from './components/Evento';
import Form from './components/Form';

function App() {

  return (
    <div className="App">
      <h1>Evento</h1>
      <Evento numero="1"/>
      <Evento numero="2"/>
      <h1>Form</h1>
      <Form/>
    </div>
  );
}

export default App;
