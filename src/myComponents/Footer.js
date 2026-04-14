
import { Link } from "react-router-dom"

const Footer=()=>{

    let fotterStyle={
        border:"2px solid black",
        backgroundColor:"black",
        position: "absolute",
        top:"100vh",
        width:"100%",
        display:"flex",
        justifyContent:"space-around",
        color:"white"
    }

    return(
        // style={{color:"violet"}}
        <footer style={fotterStyle} >
            <p>copyright &copy;</p>
            <Link to="https://github.com/roshan23-usr">KARIPE UDAY</Link>
        </footer>
    )
}

export default Footer;