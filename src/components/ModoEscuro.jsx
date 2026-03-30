import { useState } from "react";

function ModoEscuro() {
    
  const [modo, setModo] = useState("claro");
    const alternarModo = () => {
        setModo(modo === "claro" ? "escuro" : "claro");
    };

    const style = {
        claro: {
            backgroundColor: "#fff",
            color: "#000",
            padding: "20px",
            textAlign: "center",
        },
        escuro: {
            backgroundColor: "#333",
            color: "#fff",
            padding: "20px",
            textAlign: "center",
        },
    };  

    return (
        <div className={modo} style={style[modo]}>
            <h4>Modo {modo}</h4>
            <button onClick={alternarModo}>
                Alternar para modo {modo === "claro" ? "escuro" : "claro"}
            </button>
        </div>
    );
  };

  export default ModoEscuro;