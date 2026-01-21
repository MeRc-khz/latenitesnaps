import './RcAuth.scss';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useAuth } from '../../context/AuthContext';

export default function RcAuth() {
  const [email, setEmail] = useState('kris.winbush@gmail.com');
  const [password, setPassword] = useState('password');
  const { loginUser, createUser, signOut, errorMessage } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
        await loginUser(email, password);
        navigate('/');
    } catch (err) {
        // Error handled in context/toast
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
        await createUser(email, password);
        navigate('/');
    } catch (err) {
    }
  };

  const handleLogout = () => {
    signOut();
  };

  return (
    <div className="rc-auth-container">
      <div className="rc-form-container">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image="https://placeimg.com/213/190/any" // Placeholder, might need update
            title="Sign in"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              Sign in
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Login to your account or Sign up with email and password
            </Typography>
            <Typography variant="body2" color="error">
                {errorMessage}
            </Typography>
            <TextField
                id="email"
                label="Email"
                variant="standard"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
            />
            <TextField
                id="password"
                label="Password"
                type="password"
                variant="standard"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
            />
          </CardContent>
          <CardActions>
            <Button size="small" onClick={handleLogin}>Sign In</Button>
            <Button size="small" onClick={handleSignup}>Sign Up</Button>
            <Button size="small" onClick={handleLogout}>Log Out</Button>
          </CardActions>
        </Card>
      </div>
    </div> 
  );
}
