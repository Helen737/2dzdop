import React from 'react';  
import Redirect  from "./Redirect";
import Open  from "./Open";
import Close  from "./Close";
import Home from "./Home";
import {Routes, Route, Link} from 'react-router';

const App = () =>  {
    return (
        <div>
            <div className="router-nav-container">
                <nav className="navigation-menu">
                <div className="navigation-menu_container">
                    <div>
                    <Link to="/home">Главная</Link>
                    </div>
                    <div>
                    <Link to="/redirect">Перенаправление</Link>
                    </div>
                    <div>
                    <Link to="/close">Закрыть страницу</Link>
                    </div>
                    <div>
                    <Link to="/open">Открыть страницу</Link>
                    </div>
                    
                </div>
                </nav>
            </div>
            <Routes>
                <Route path="/redirect" element={<Redirect />} />
                <Route path="/close" element={<Close />} />
                <Route path="/open" element={<Open />} />
                <Route path="/home" element={<Home />} />
            </Routes>
            </div>
  );
}
export default App; 