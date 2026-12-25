import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Ripples from "./Pages/Ripples/index";
import Portfolio from './Pages/Portfolio';
function App() {
    const [count, setCount] = useState(0);
    return (_jsx(_Fragment, { children: _jsxs(Routes, { children: [_jsx(Route, { path: '/', element: _jsx(Portfolio, {}) }), _jsx(Route, { path: "/Ripples", element: _jsx(Ripples, {}) })] }) }));
}
export default App;
