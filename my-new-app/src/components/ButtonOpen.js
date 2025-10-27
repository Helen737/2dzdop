import {useState} from 'react';

const ButtonOpen = () => {  
     
    const [url, setUrl] = useState('');  
    const handleChange = event => { setUrl(event.target.value); };  
    const handleClick = () => { 
        setUrl(''); };
return ( 
    <div>
        <h1>Введите Ваш url!</h1>  
        <input id="url" name="url" type="text" onChange={handleChange} value={url} />  
        <button  type="button" onClick={handleClick}>Открыть новую страницу</button>  
        
    </div>
);
}
export default ButtonOpen;