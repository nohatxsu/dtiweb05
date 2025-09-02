import NavBar from "./../components/NavBar.jsx"
import Footer from "../components/Footer.jsx"

function Home() {
  return (
    <div>
        <NavBar />
        <h1 style={{textAlign: 'center', color: 'blue'}}>
            Home Page
        </h1>
        <hr />
        <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore autem hic rerum facere sapiente laboriosam itaque et pariatur totam! Voluptatibus sapiente corporis, aperiam doloribus iusto vero perspiciatis expedita tempore odit!
        </p> 
        <Footer />
    </div>
 
)
}
export default Home