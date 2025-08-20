import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Paper, Typography, Button, CircularProgress } from '@mui/material';
import storage from '../utils/storage';
import logger from '../utils/logger';


export default function RedirectHandler(){
const { shortcode } = useParams();
const [state, setState] = React.useState({loading:true, message:null});


React.useEffect(()=>{
logger.info('RedirectHandler accessed', { shortcode });
const data = storage.get(shortcode);
if(!data){ logger.error('Shortcode not found', {shortcode}); setState({loading:false, message:'Short link not found.'}); return; }


const now = new Date();
const expiry = new Date(data.expiryAt);
if(now > expiry){ logger.info('Short link expired', {shortcode}); setState({loading:false, message:'Short link has expired.'}); return; }


// record click
const ts = new Date().toISOString();
const source = document.referrer || 'direct';
const geo = (navigator.language || 'unknown');
const click = { ts, source, geo };
data.clicks = data.clicks || [];
data.clicks.push(click);
storage.set(shortcode, data);
logger.info('Recorded click', { shortcode, click });

setTimeout(()=>{
window.location.href = data.original;
}, 700);


setState({loading:true, message:'Redirecting...'});
},[shortcode]);


return (
<Paper sx={{ p:3 }}>
<Typography variant="h6">{state.message}</Typography>
{!state.loading && <Button component={Link} to="/">Go back</Button>}
{state.loading && <CircularProgress sx={{ mt:2 }} />}
</Paper>
);
}