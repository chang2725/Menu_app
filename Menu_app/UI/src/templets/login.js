import React, { useState } from 'react';
import { Button, TextField, Typography, Paper, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import '../css/LoginPage.css';  // Add a CSS file for custom styles

// Styled Paper for the login form
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%', // Make it responsive
  maxWidth: '400px', // Limit the width
  backgroundColor: 'white',
  borderRadius: '20px',
}));

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'Vijay@1231' && email === 'changvijay54@gmail.com') {
      navigate('/admin');
    }
    else{
      navigate('/admin');
    }
  };

  React.useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="login-container">
      <Grid container justifyContent="center" alignItems="center" className="login-grid">
        <Grid item>
          <StyledPaper className={isVisible ? 'enter' : ''}>
            <Typography component="h1" variant="h5" className="welcome-text">
              Welcome Back
            </Typography>
            <Typography component="p" variant="body1" className="welcome-subtext">
              Please sign-in to continue!
            </Typography>
            <form onSubmit={handleLogin} className="login-form">
              <TextField
                margin="normal"
                required
                fullWidth
                label="Email Address"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                InputProps={{ style: { borderRadius: '12px' } }} // Customize input style
              />
              <TextField
                margin="normal"
                required
                fullWidth
                label="Password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{ style: { borderRadius: '12px' } }} // Customize input style
              />
              <Typography className="forgot-password">Forgot your password?</Typography>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                className="login-button"
              >
                Sign in
              </Button>
              <Typography className="signup-text">
                Don't have an account? <a href="/signup" className="signup-link">Signup</a>
              </Typography>
            </form>
          </StyledPaper>
        </Grid>
      </Grid>
    </div>
  );
};

export default LoginPage;
