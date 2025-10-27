import React, { useState, useEffect } from 'react';  
  
function WelcomeMessage() {  
  const [dateTime, setDateTime] = useState(new Date());  
  
  useEffect(() => {  
    const timer = setInterval(() => {  
      setDateTime(new Date());  
    }, 1000);  
      
    return () => clearInterval(timer);  
  }, );  
  
  return (  
    <div className="welcome-message">  
      <h1>Добро пожаловать!</h1>  
      <p>Текущая дата и время: {dateTime.toLocaleString()}</p>  
    </div>  
  );  
}  
  
export default WelcomeMessage; 