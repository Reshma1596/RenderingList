import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListProduct from './ListProduct'
import UiLibraryDemo from './UiLibrary'

function App() {
 

      let product1 ={image:"https://media.timeout.com/images/105594173/image.jpg", title:"Chashu Ramen", price:"$25"}

      let product2 ={image:"https://tse2.mm.bing.net/th/id/OIP.4PzliOkBBzzHymKRjSN90AHaE8?w=1200&h=800&rs=1&pid=ImgDetMain&o=7&rm=3", title:"Karage", price:"$17"}

      let product3 ={image:"https://www.tasteofhome.com/wp-content/uploads/2021/05/Matcha-Ice-Cream.jpg?fit=700%2C700", title:"Matcha Icecream", price:"$10"}

      let ListofProduct = [product1,product2,product3]
      
  return (
    <>
    <div style={{
      display: "flex", 
      flexDirection: "row", 
      gap: "20px", 
      padding: "20px",
      border: "2px solid #ccc",
      borderRadius: "10px",
      maxWidth: "400vh",
      overflowX: "auto",  // Horizontal scroll if too many items
      
    }}>
    
        {ListofProduct.map((item, index) => {
          return<ListProduct 
            key={index}
            title ={item.title}
            price = {item.price} 
            image={item.image}
            />
        })} 
     
        
      
    </div>

     
      
    </>
  )
}

export default App
