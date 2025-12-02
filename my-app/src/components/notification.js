import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Chip,
  CircularProgress,
  Alert
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

// Styled components
const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  borderRadius: "12px",
  overflow: "hidden"
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: "#1976d2",
  "& .MuiTableCell-head": {
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "0.95rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  }
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#f5f5f5"
  },
  "&:hover": {
    backgroundColor: "#e3f2fd",
    transition: "background-color 0.3s ease"
  },
  "&:last-child td, &:last-child th": {
    border: 0
  }
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  padding: "16px",
  fontSize: "0.9rem"
}));

const DateChip = styled(Chip)(({ theme }) => ({
  fontWeight: 500,
  backgroundColor: "#e8f5e9",
  color: "#2e7d32",
  "& .MuiChip-icon": {
    color: "#2e7d32"
  }
}));

const UpcomingServicesTable = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/customers");
        const today = new Date();
// Inside useEffect, modify the processing
const processed = res.data.map(c => {
  const dateMap = {
    "1st Service": c.firstService,
    "2nd Service": c.secondService,
    "3rd Service": c.thirdService,
    "1st Agreement": c.firstAgreement,
    "2nd Agreement": c.secondAgreement,
    "3rd Agreement": c.thirdAgreement
  };

  // Convert all dates to Date objects and filter future dates
  const futureDates = Object.entries(dateMap)
    .filter(([name, date]) => date)
    .map(([name, date]) => [name, new Date(date)])
    .filter(([name, date]) => !isNaN(date.getTime()) && date >= today);

  if (futureDates.length === 0) return { ...c, upcomingDate: null, upcomingType: null };

  // Find the earliest date
  const [upcomingType, upcomingDate] = futureDates.reduce((min, curr) => {
    return curr[1] < min[1] ? curr : min;
  });

  return { ...c, upcomingDate, upcomingType };
});


        processed.sort((a, b) => {
          if (!a.upcomingDate) return 1;
          if (!b.upcomingDate) return -1;
          return a.upcomingDate - b.upcomingDate;
        });

        setCustomers(processed);
        setLoading(false);
      } catch (err) {
        setError("Failed to load customer data");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3, fontWeight: 600, color: "#1976d2" }}>
        Upcoming Services Schedule
      </Typography>
      
      <StyledTableContainer component={Paper}>
        <Table>
            <StyledTableHead>
            <TableRow>
                <TableCell>Job No</TableCell>
                <TableCell>Client Name</TableCell>
                <TableCell>Address</TableCell>
                <TableCell>Contact Number</TableCell>
                <TableCell>Additional Note</TableCell>
                <TableCell>Upcoming Service Date</TableCell>
                <TableCell>Service Type</TableCell> {/* NEW COLUMN */}
            </TableRow>
            </StyledTableHead>
                    <TableBody>
                 {customers.map((c, i) => (
                <StyledTableRow key={i}>
                <StyledTableCell>{c.jobNo}</StyledTableCell>
                <StyledTableCell>{c.clientName}</StyledTableCell>
                <StyledTableCell>{c.address}</StyledTableCell>
                <StyledTableCell>{c.contactNumber}</StyledTableCell>
                <StyledTableCell>{c.additionalNote || "-"}</StyledTableCell>
                <StyledTableCell>
                    {c.upcomingDate ? (
                    <DateChip
                        icon={<CalendarTodayIcon />}
                        label={c.upcomingDate.toLocaleDateString()}
                        size="small"
                    />
                    ) : (
                    <Chip label="N/A" size="small" variant="outlined" />
                    )}
                </StyledTableCell>
                <StyledTableCell>
                    {c.upcomingType || "-"} {/* SHOW SERVICE TYPE */}
                </StyledTableCell>
                </StyledTableRow>
            ))}
            </TableBody>    
        </Table>
      </StyledTableContainer>
      
      {customers.length === 0 && (
        <Box mt={3}>
          <Alert severity="info">No upcoming services scheduled</Alert>
        </Box>
      )}
    </Box>
  );
};

export default UpcomingServicesTable;