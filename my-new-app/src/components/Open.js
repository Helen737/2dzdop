import React from "react";
import ButtonOpen from "./ButtonOpen";


const Open = () => {
    window.open('http://localhost:3000/open','_blank')
    return (
        <ButtonOpen />
    )
    
};
export default Open;

