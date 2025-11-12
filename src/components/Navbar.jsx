
import {NavLink } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav>
      <div className="brand">MiniShop</div>
      <div className="links">
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
        <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>Products</NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>Cart ({cartCount})</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>About</NavLink>
        <NavLink to="/my-products" className={({isActive})=>(isActive?"active":"")}>My Products</NavLink>
      </div>
    </nav>
  );
}
