import Item from './Components/Item'
import Cart from './Components/Cart'
import './App.css'

function App() {


  return (
    <>
     <Item name="MacBook" price = {100000} />
     <Item name="PenDrive" price = {4000} />
     <Item name="Mobile" price = {50000} />
     <Cart />
    </>
  )
}

export default App
