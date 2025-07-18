import React from 'react';
import AppRoutes from './routes/AppRoutes';

import './App.css';

function App() {
  return (
    <div className="App">
      <div className="text-3xl font-bold">Heaeder</div>
      <AppRoutes />
      <div className="text-3xl font-bold">Footer</div>
    </div>
  );
}

export default App;
