import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box, Badge, IconButton } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = () => {
  const [notificationCount, setNotificationCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("http://localhost:5000/customers");
        const today = new Date();
        const daysBefore = 7;

        let count = 0;

        res.data.forEach(c => {
          const dateMap = {
            "1st Service": c.firstService,
            "2nd Service": c.secondService,
            "3rd Service": c.thirdService,
            "1st Agreement": c.firstAgreement,
            "2nd Agreement": c.secondAgreement,
            "3rd Agreement": c.thirdAgreement
          };

          Object.values(dateMap).forEach(date => {
            if (!date) return;
            const diffDays = Math.ceil((new Date(date) - today) / (1000 * 60 * 60 * 24));
            if (diffDays >= 0 && diffDays <= daysBefore) count++;
          });
        });

        setNotificationCount(count);
      } catch (err) {
        console.error(err);
      }
    };

    fetchNotifications();
  }, []);

  const handleNotificationClick = () => {
    navigate("/notice"); // go to notifications page
  };

  return (
    <AppBar position="fixed" sx={{ backgroundColor: "#1976d2" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Solar Management
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button color="inherit" href="/table">Home</Button>
          <Button color="inherit" href="/form">Form</Button>
          <Button color="inherit" href="/notice">Schedule</Button>
          <Button color="inherit" href="/form">About</Button>

          {/* Notification Bell */}
          <IconButton color="inherit" onClick={handleNotificationClick}>
            <Badge badgeContent={notificationCount} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
