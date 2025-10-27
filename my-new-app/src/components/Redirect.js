import React from "react";
import ButtonRedirect from "./ButtonRedirect";

const Redirect = () => {
    window.open('http://localhost:3000/redirect','_blank')
    return (
        <ButtonRedirect />
    );
};


export default Redirect;