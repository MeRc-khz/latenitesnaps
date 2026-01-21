import './App.scss';
import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import RcAuth from '../components/rc-auth/RcAuth.jsx';
import RcMain from '../routes/rc-main/RcMain.jsx';
import AuthCheck from '../hoc/AuthCheck.jsx';
import { Routes, Route } from 'react-router-dom';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

export default function App() {
    return (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <div className="app">
            <Routes>
              <Route path="/" element={
                  <AuthCheck>
                      <RcMain />
                  </AuthCheck>
              } />
              <Route path="/auth" element={<RcAuth />} />
            </Routes>
        </div>
      </ThemeProvider>
    );
}
