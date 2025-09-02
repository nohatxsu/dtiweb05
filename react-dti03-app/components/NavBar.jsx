import { Link } from ('react-router-dom')
function NavBar() {
  return (
    <div style={{textAlign: 'center'}}>
        <Link style={{textdecoration: 'none'}} to="/">Home</Link> |
        <Link style={{textdecoration: 'none'}} to="/about">About</Link> |
        <Link style={{textdecoration: 'none'}} to="/contact">Contact</Link> |
        <Link style={{textdecoration: 'none'}} to="/sau/iot/gallery">Gallery</Link> |
        <Link style={{textdecoration: 'none'}} to="/user/register">Register</Link>
        <hr />
    </div>
  )
}

export default NavBar