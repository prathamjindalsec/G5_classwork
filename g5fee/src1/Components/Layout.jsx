import { Link, useNavigate } from "react-router-dom";

import { IoMdLogOut } from "react-icons/io";

export function Layout(){
    const navigate = useNavigate();

    return(
        <nav className="bh5 bg50 p2 fxc jsb fsl">
            &#9812;
            <div className="fss">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/products">Products</Link>
                <Link to="/store">Inventory</Link>
            </div>
            <button className="btn4 fxc fs5 bg50" onClick={()=>navigate("/login")}>
                <IoMdLogOut />
            </button>
        </nav>
    );
}