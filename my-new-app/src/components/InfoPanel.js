import React, { useState, useEffect } from 'react';  
  
function InfoPanel() {  
  const [userAgent, setUserAgent] = useState(navigator.userAgent);  
  const [viewport, setViewport] = useState({  
    width: window.innerWidth,  
    height: window.innerHeight,  
    density: window.devicePixelRatio  
  });  
  
  useEffect(() => {  
    const handleResize = () => {  
      setViewport({  
        width: window.innerWidth,  
        height: window.innerHeight,  
        density: window.devicePixelRatio  
      });  
    };  
  
    window.addEventListener('resize', handleResize);  
      
    return () => {  
      window.removeEventListener('resize', handleResize);  
    };  
  }, );  
  
  return (  
    <div className="info-panel">  
      <h2>Информация о вашем устройстве</h2>  
      <div>  
        <p>User-Agent: {userAgent}</p>  
        <p>Viewport: {viewport.width}x{viewport.height}</p>  
        <p>Плотность пикселей: {viewport.density}</p>  
      </div>  
    </div>  
  );  
}  
  
export default InfoPanel;  
