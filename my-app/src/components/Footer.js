// components/Footer.js
import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#1976d2",
        color: "#fff",
        py: 2,
        textAlign: "center",
        position: "fixed", // fixed at bottom
        bottom: 0,
        width: "100%",     // span full width
        zIndex: 1200       // make sure it’s above other content
      }}
    >
      <Typography variant="body2">
        &copy; {new Date().getFullYear()} Solar Customer Management System. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
