import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material';
import ShortenerPage from './pages/ShortenerPage';
import StatsPage from './pages/StatsPage';
import RedirectHandler from './pages/RedirectHandler';
import logger from './utils/logger';


function App(){
React.useEffect(()=>{
logger.info('App mounted');
},[]);


return (
<div>
<AppBar position="static">
<Toolbar>
<Typography variant="h6" sx={{ flexGrow: 1 }}>URL Shortener</Typography>
<Button color="inherit" component={Link} to="/">Shorten</Button>
<Button color="inherit" component={Link} to="/stats">Statistics</Button>
</Toolbar>
</AppBar>
<Container sx={{ mt: 4 }}>
<Routes>
<Route path="/" element={<ShortenerPage/>} />
<Route path="/stats" element={<StatsPage/>} />
<Route path="/:shortcode" element={<RedirectHandler/>} />
</Routes>
</Container>
</div>
);
}


export default App;