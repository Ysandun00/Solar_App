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
  CircularProgress
} from "@mui/material";
import { styled } from "@mui/material/styles";

// Styled header cell with custom color
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  backgroundColor: "#1976d2", // Blue color - you can change this
  color: "white",
  fontWeight: "bold",
  fontSize: "12px",
  padding: "8px"
}));

// Styled body cell
const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: "#f5f5f5"
  },
  '&:hover': {
    backgroundColor: "#e3f2fd"
  }
}));

const CustomerTable = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/customers")
      .then(res => {
        setCustomers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Helper to format date nicely
  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toISOString().split("T")[0];
  };

  // Check which services to display based on current date
  const getVisibleServices = (customer) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstService = customer.firstService ? new Date(customer.firstService) : null;
    const secondService = customer.secondService ? new Date(customer.secondService) : null;
    const thirdService = customer.thirdService ? new Date(customer.thirdService) : null;

    // If first service exists and hasn't passed yet, show only first
    if (firstService && firstService >= today) {
      return { service1: firstService, service2: null, service3: null };
    }
    
    // If first service passed but second service exists and hasn't passed, show first and second
    if (firstService && firstService < today && secondService && secondService >= today) {
      return { service1: firstService, service2: secondService, service3: null };
    }
    
    // If first and second passed but third exists and hasn't passed, show second and third
    if (secondService && secondService < today && thirdService && thirdService >= today) {
      return { service1: secondService, service2: thirdService, service3: null };
    }
    
    // If all services passed or only one/two exist, show them as is
    return { 
      service1: firstService, 
      service2: secondService, 
      service3: thirdService 
    };
  };

// Only show agreement if all 3 services are completed
const getVisibleAgreements = (customer) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const firstService = customer.firstService ? new Date(customer.firstService) : null;
  const secondService = customer.secondService ? new Date(customer.secondService) : null;
  const thirdService = customer.thirdService ? new Date(customer.thirdService) : null;

  // Check if all 3 services are completed (i.e., before today)
  const allServicesCompleted =
    firstService && firstService < today &&
    secondService && secondService < today &&
    thirdService && thirdService < today;

  if (!allServicesCompleted) {
    return { agreement1: null, agreement2: null, agreement3: null };
  }

  const firstAgreement = customer.firstAgreement ? new Date(customer.firstAgreement) : null;
  const secondAgreement = customer.secondAgreement ? new Date(customer.secondAgreement) : null;
  const thirdAgreement = customer.thirdAgreement ? new Date(customer.thirdAgreement) : null;

  // Show only the first agreement not passed yet
  if (firstAgreement && firstAgreement >= today) {
    return { agreement1: firstAgreement, agreement2: null, agreement3: null };
  }

  if (firstAgreement && firstAgreement < today && secondAgreement && secondAgreement >= today) {
    return { agreement1: secondAgreement, agreement2: null, agreement3: null };
  }

  if (secondAgreement && secondAgreement < today && thirdAgreement && thirdAgreement >= today) {
    return { agreement1: thirdAgreement, agreement2: null, agreement3: null };
  }

  return { agreement1: null, agreement2: null, agreement3: null };
};


  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, color: "#1976d2", fontWeight: "bold" }}>
        Customer List
      </Typography>
      
      <TableContainer component={Paper} elevation={3}>
        <Table sx={{ minWidth: 650 }} aria-label="customer table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Job No</StyledTableCell>
              <StyledTableCell>Client Name</StyledTableCell>
              <StyledTableCell>Address</StyledTableCell>
              <StyledTableCell>Contact Number</StyledTableCell>
              <StyledTableCell>Capacity</StyledTableCell>
              <StyledTableCell>Job Start Date</StyledTableCell>
              <StyledTableCell>Job Finished Date</StyledTableCell>
              <StyledTableCell>Commissioned Date</StyledTableCell>
              <StyledTableCell>Additional Note</StyledTableCell>
              {/* Services */}
              <StyledTableCell>1st Service</StyledTableCell>
              <StyledTableCell>2nd Service</StyledTableCell>
              <StyledTableCell>3rd Service</StyledTableCell>
              {/* Agreements */}
              <StyledTableCell>1st Agreement</StyledTableCell>
              <StyledTableCell>2nd Agreement</StyledTableCell>
              <StyledTableCell>3rd Agreement</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {customers.map((c) => {
              const visibleServices = getVisibleServices(c);
              const visibleAgreements = getVisibleAgreements(c);
              
              return (
                <StyledTableRow key={c._id}>
                  <TableCell>{c.jobNo}</TableCell>
                  <TableCell>{c.clientName}</TableCell>
                  <TableCell>{c.address}</TableCell>
                  <TableCell>{c.contactNumber}</TableCell>
                  <TableCell>{c.capacity}</TableCell>
                  <TableCell>{formatDate(c.jobStartDate)}</TableCell>
                  <TableCell>{formatDate(c.jobFinishedDate)}</TableCell>
                  <TableCell>{formatDate(c.commissionedDate)}</TableCell>
                  <TableCell>{c.additionalNote}</TableCell>
                  {/* Conditional Services - Show existing and next only */}
                  <TableCell>{formatDate(visibleServices.service1)}</TableCell>
                  <TableCell>{formatDate(visibleServices.service2)}</TableCell>
                  <TableCell>{formatDate(visibleServices.service3)}</TableCell>
                  {/* Conditional Agreements - Show existing and next only */}
                  <TableCell>{formatDate(visibleAgreements.agreement1)}</TableCell>
                  <TableCell>{formatDate(visibleAgreements.agreement2)}</TableCell>
                  <TableCell>{formatDate(visibleAgreements.agreement3)}</TableCell>
                </StyledTableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default CustomerTable;