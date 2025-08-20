import React, { useState } from "react";
import {
  Paper,
  Grid,
  TextField,
  Alert,
  Button,
  Typography,
  Box,
  IconButton,
} from "@mui/material";



import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';


const MAX_ITEMS = 5;

export default function ShortenerForm() {
  const [items, setItems] = useState([{ url: "", validity: "", shortcode: "" }]);
  const [errMsgs, setErrMsgs] = useState([]);
  const [results, setResults] = useState([]);
  const [globalMsg, setGlobalMsg] = useState(null);

  const updateItem = (idx, field, value) => {
    const newItems = [...items];
    newItems[idx][field] = value;
    setItems(newItems);
  };

  const addItem = () => {
    if (items.length < MAX_ITEMS) {
      setItems([...items, { url: "", validity: "", shortcode: "" }]);
    }
  };

  const removeItem = (idx) => {
    const newItems = items.filter((_, i) => i !== idx);
    setItems(newItems);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setGlobalMsg({ type: "success", text: "Copied to clipboard!" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setResults([
      {
        original: items[0].url,
        shortcode: "abc123",
        createdAt: Date.now(),
        expiryAt: Date.now() + 30 * 60000,
      },
    ]);
  };

  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          {items.map((it, idx) => (
            <Paper key={idx} sx={{ p: 2, my: 2 }} elevation={2}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label={`Original URL #${idx + 1}`}
                    value={it.url}
                    onChange={(e) => updateItem(idx, "url", e.target.value)}
                  />
                </Grid>
                <Grid item xs={6} md={3}>
                  <TextField
                    fullWidth
                    label="Validity (minutes)"
                    value={it.validity}
                    onChange={(e) => updateItem(idx, "validity", e.target.value)}
                    placeholder="30"
                  />
                </Grid>
                <Grid item xs={6} md={3}>
                  <TextField
                    fullWidth
                    label="Preferred shortcode (optional)"
                    value={it.shortcode}
                    onChange={(e) => updateItem(idx, "shortcode", e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  {errMsgs.map((m, i) => (
                    <Alert key={i} severity="error">
                      {m}
                    </Alert>
                  ))}
                </Grid>
                <Grid item>
                  {items.length > 1 && (
                    <IconButton onClick={() => removeItem(idx)}>
                      <RemoveIcon />
                    </IconButton>
                  )}
                  {idx === items.length - 1 && items.length < MAX_ITEMS && (
                    <IconButton onClick={addItem}>
                      <AddIcon />
                    </IconButton>
                  )}
                </Grid>
              </Grid>
            </Paper>
          ))}

          <Box sx={{ mt: 2 }}>
            <Button variant="contained" type="submit">
              Create Short Links
            </Button>
          </Box>
        </form>

        {globalMsg && (
          <Alert sx={{ mt: 2 }} severity={globalMsg.type}>
            {globalMsg.text}
          </Alert>
        )}

        {results.length > 0 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">Results</Typography>
            {results.map((r) => {
              const shortUrl = `${window.location.origin}/${r.shortcode}`;
              return (
                <Paper key={r.shortcode} sx={{ p: 2, my: 1 }}>
                  <Grid container alignItems="center" spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Typography>
                        <strong>Original:</strong> {r.original}
                      </Typography>
                      <Typography>
                        <strong>Short:</strong>{" "}
                        <a href={`/${r.shortcode}`}>{shortUrl}</a>
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography>
                        Expires: {new Date(r.expiryAt).toLocaleString()}
                      </Typography>
                      <Typography>
                        Created: {new Date(r.createdAt).toLocaleString()}
                      </Typography>
                    </Grid>
                    <Grid item>
                      <Button
                        startIcon={<ContentCopyIcon />}
                        onClick={() => copyToClipboard(shortUrl)}
                      >
                        Copy
                      </Button>
                    </Grid>
                  </Grid>
                </Paper>
              );
            })}
          </Box>
        )}
      </Paper>
    </Box>
  );
}
