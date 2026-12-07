import { useContext } from "react";
import { DarkModeContext, LoginContext } from "../App";

export function Child_Gen2(){
    const darkMode = useContext(DarkModeContext);

    return(
        <div className="b1 fyc bg51 p3">
            <h3>Level-C : child of Level-B</h3>
            <h2 style={{color:"yellow"}}> Dark Mode:{DarkMode ? "ON":"OFF"}
            </h2>
            <h4>Shown login status using context created at Level-A</h4>
        </div>
    );
}