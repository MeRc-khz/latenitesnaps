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
    primary: {
      main: '#FF6B00', // Neon Orange
    },
    background: {
      default: '#2C2420', // Dark Tan
      paper: '#3D342F',
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#3D342F',
        },
      },
    }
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
