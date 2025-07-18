import React from 'react';
import { Routes, Route } from 'react-router-dom';

import SignIn from "../modules/SignIn"
import PlayLists from '../modules/PlayLists';


const AppRoutes: React.FC = () => {
    return (
        <Routes>
            <Route path="/" element={<div>Home Page</div>} />
            <Route path="/login" element={<SignIn/>} />
            <Route path="/playlists" element={<PlayLists/>} />
        </Routes>
    );
};

export default AppRoutes;