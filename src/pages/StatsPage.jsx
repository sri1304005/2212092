import React, { useState, useEffect } from "react";
import {
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Collapse,
  Box,
} from "@mui/material";
import logger from "../utils/logger";

export default function StatsPage() {
  const [map, setMap] = useState({});
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("url_shortener_map_v1");
    if (saved) {
      setMap(JSON.parse(saved));
    }
  }, []);

  const toggle = (code) => {
    setExpanded((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const clearData = () => {
    localStorage.removeItem("url_shortener_map_v1");
    setMap({});
    logger.info("Cleared all mappings");
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Short URL Statistics
      </Typography>
      <Button variant="outlined" onClick={clearData} sx={{ mb: 2 }}>
        Clear All
      </Button>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Shortcode</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Expiry</TableCell>
              <TableCell>Clicks</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Object.keys(map).length === 0 && (
              <TableRow>
                <TableCell colSpan={6}>No shortened URLs yet.</TableCell>
              </TableRow>
            )}
            {Object.entries(map).map(([code, data]) => (
              <React.Fragment key={code}>
                <TableRow>
                  <TableCell>{code}</TableCell>
                  <TableCell
                    style={{
                      maxWidth: 300,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {data.original}
                  </TableCell>
                  <TableCell>
                    {new Date(data.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    {new Date(data.expiryAt).toLocaleString()}
                  </TableCell>
                  <TableCell>{(data.clicks || []).length}</TableCell>
                  <TableCell>
                    <Button size="small" onClick={() => toggle(code)}>
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell colSpan={6} sx={{ p: 0 }}>
                    <Collapse
                      in={expanded[code] || false}
                      timeout="auto"
                      unmountOnExit
                    >
                      <Box sx={{ p: 2 }}>
                        <Typography variant="subtitle1">
                          Click Records
                        </Typography>
                        {!data.clicks || data.clicks.length === 0 ? (
                          <Typography>No clicks yet.</Typography>
                        ) : (
                          <Table size="small">
                            <TableHead>
                              <TableRow>
                                <TableCell>Timestamp</TableCell>
                                <TableCell>Source (referrer)</TableCell>
                                <TableCell>Geo (coarse)</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {data.clicks.map((c, i) => (
                                <TableRow key={i}>
                                  <TableCell>
                                    {new Date(c.ts).toLocaleString()}
                                  </TableCell>
                                  <TableCell>{c.source}</TableCell>
                                  <TableCell>{c.geo}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        )}
                      </Box>
                    </Collapse>
                  </TableCell>
                </TableRow>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
