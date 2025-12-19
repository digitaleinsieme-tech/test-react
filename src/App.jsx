import { useContext } from 'react';
import { Routes, Route } from "react-router-dom";
import NavBar from './components/navbar';
import CardSection from './components/cardsection';
import ListPosts from './components/fetchdata';
import FormR from './components/form-reducer';
import MyContext from './stores/provider';
import Cart from './components/Cart';
import './App.css';
import CounterHook from './custom_hooks/counter-hook';

function App() {
  // const [count, setCount] = useContext(MyContext);

  return (
    <>
      <NavBar />

      

      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/servizi" element={<h1>Servizi</h1>} />
        <Route path="/contatti" element={<h1>Contatti</h1>} />
        <Route path="/cards" element={<CardSection />} />
        <Route path="/posts" element={<ListPosts />} />
        <Route path="/form" element={<FormR />} />
        <Route path="/myCart" element={<Cart />} />
        <Route path="/customHook" element = {<CounterHook />} />
      </Routes>

     

      {/* <h2>count is {count}</h2>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(c => c - 1)}>-</button> */}
    </>
  );
}

export default App;
