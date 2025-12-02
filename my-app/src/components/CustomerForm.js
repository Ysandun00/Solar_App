import React, { useState } from "react";
import Swal from "sweetalert2";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Grid,
  Alert,
  CircularProgress,
  Container,
  Divider,
  Card,
  InputAdornment,
  Fade
} from "@mui/material";
import { styled } from "@mui/material/styles";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SaveIcon from "@mui/icons-material/Save";
import WorkIcon from "@mui/icons-material/Work";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import SpeedIcon from "@mui/icons-material/Speed";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import NotesIcon from "@mui/icons-material/Notes";

const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  padding: "40px 20px"
}));

const StyledCard = styled(Card)(({ theme }) => ({
  padding: "48px",
  borderRadius: "24px",
  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
  maxWidth: "1000px",
  margin: "0 auto",
  background: "#ffffff",
  backdropFilter: "blur(10px)"
}));

const FormHeader = styled(Box)(({ theme }) => ({
  marginBottom: "40px",
  textAlign: "center"
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  width: "80px",
  height: "80px",
  borderRadius: "50%",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 20px",
  boxShadow: "0 8px 24px rgba(102, 126, 234, 0.4)"
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#f8f9fa",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "#ffffff",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)"
    },
    "&.Mui-focused": {
      backgroundColor: "#ffffff",
      boxShadow: "0 4px 16px rgba(102, 126, 234, 0.2)"
    }
  },
  "& .MuiInputLabel-root": {
    fontWeight: 500
  }
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  padding: "16px 48px",
  fontSize: "1.1rem",
  fontWeight: 700,
  textTransform: "none",
  borderRadius: "12px",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  boxShadow: "0 8px 24px rgba(102, 126, 234, 0.4)",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 12px 32px rgba(102, 126, 234, 0.5)",
    background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)"
  },
  "&:active": {
    transform: "translateY(0)"
  }
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.1rem",
  fontWeight: 700,
  color: "#667eea",
  marginBottom: "20px",
  marginTop: "32px",
  display: "flex",
  alignItems: "center",
  gap: "8px"
}));

const CustomerForm = () => {
  const [formData, setFormData] = useState({
    jobNo: "",
    clientName: "",
    address: "",
    contactNumber: "",
    capacity: "",
    jobStartDate: "",
    jobFinishedDate: "",
    commissionedDate: "",
    additionalNote: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.jobNo.trim()) {
      newErrors.jobNo = "Job number is required";
    }

    if (!formData.clientName.trim()) {
      newErrors.clientName = "Client name is required";
    }

    if (formData.contactNumber && !/^\+?[\d\s-()]+$/.test(formData.contactNumber)) {
      newErrors.contactNumber = "Invalid contact number format";
    }

    if (!formData.commissionedDate) {
      newErrors.commissionedDate = "Commissioned date is required";
    }

    if (formData.jobStartDate && formData.jobFinishedDate) {
      if (new Date(formData.jobStartDate) > new Date(formData.jobFinishedDate)) {
        newErrors.jobFinishedDate = "Finish date must be after start date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  // Submit form
  const handleSubmit = async () => {
    if (!validateForm()) {
      await Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: "Please fix the errors in the form",
        confirmButtonColor: "#764ba2",
        background: "#ffffff",
        customClass: {
          popup: 'rounded-xl'
        }
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        await Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Customer added successfully!",
          confirmButtonColor: "#667eea",
          background: "#ffffff",
          customClass: {
            popup: 'rounded-xl'
          },
          timer: 2000,
          showConfirmButton: true
        });
        
        setFormData({
          jobNo: "",
          clientName: "",
          address: "",
          contactNumber: "",
          capacity: "",
          jobStartDate: "",
          jobFinishedDate: "",
          commissionedDate: "",
          additionalNote: ""
        });
        setErrors({});
      } else {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: data.message || "Failed to add customer",
          confirmButtonColor: "#ef4444",
          background: "#ffffff",
          customClass: {
            popup: 'rounded-xl'
          }
        });
      }
    } catch (err) {
      await Swal.fire({
        icon: "error",
        title: "Request Failed",
        text: err.message || "Something went wrong",
        confirmButtonColor: "#ef4444",
        background: "#ffffff",
        customClass: {
          popup: 'rounded-xl'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground>
      <Container maxWidth="lg">
        <Fade in={true} timeout={800}>
          <StyledCard elevation={24}>
            <FormHeader>
              <IconWrapper>
                <PersonAddIcon sx={{ fontSize: 48, color: "#ffffff" }} />
              </IconWrapper>
              <Typography variant="h3" component="h1" fontWeight={800} 
                sx={{ 
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 1
                }}>
                Add New Customer
              </Typography>
              <Typography variant="body1" color="text.secondary" fontSize="1.1rem">
                Complete the form below to register a new customer
              </Typography>
            </FormHeader>

            <Divider sx={{ mb: 4, borderColor: "#e0e0e0" }} />

            <Box component="form">
              {/* Basic Information */}
              <SectionTitle>
                <WorkIcon /> Basic Information
              </SectionTitle>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    required
                    label="Job Number"
                    name="jobNo"
                    value={formData.jobNo}
                    onChange={handleChange}
                    error={!!errors.jobNo}
                    helperText={errors.jobNo}
                    placeholder="Enter job number"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <WorkIcon sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    required
                    label="Client Name"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    error={!!errors.clientName}
                    helperText={errors.clientName}
                    placeholder="Enter client name"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>

              {/* Contact Information */}
              <SectionTitle>
                <PhoneIcon /> Contact Information
              </SectionTitle>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    label="Contact Number"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    error={!!errors.contactNumber}
                    helperText={errors.contactNumber}
                    placeholder="+1 234 567 8900"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneIcon sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    label="Capacity"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleChange}
                    placeholder="Enter capacity"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SpeedIcon sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <StyledTextField
                    fullWidth
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter full address"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOnIcon sx={{ color: "#667eea" }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>

              {/* Date Information */}
              <SectionTitle>
                <CalendarTodayIcon /> Important Dates
              </SectionTitle>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    label="Job Start Date"
                    name="jobStartDate"
                    type="date"
                    value={formData.jobStartDate}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    label="Job Finished Date"
                    name="jobFinishedDate"
                    type="date"
                    value={formData.jobFinishedDate}
                    onChange={handleChange}
                    error={!!errors.jobFinishedDate}
                    helperText={errors.jobFinishedDate}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    required
                    label="Commissioned Date"
                    name="commissionedDate"
                    type="date"
                    value={formData.commissionedDate}
                    onChange={handleChange}
                    error={!!errors.commissionedDate}
                    helperText={errors.commissionedDate}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </Grid>

              {/* Additional Notes */}
              <SectionTitle>
                <NotesIcon /> Additional Information
              </SectionTitle>

              <StyledTextField
                fullWidth
                label="Additional Note"
                name="additionalNote"
                value={formData.additionalNote}
                onChange={handleChange}
                placeholder="Enter any additional notes or comments..."
                multiline
                rows={4}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ alignSelf: "flex-start", mt: 2 }}>
                      <NotesIcon sx={{ color: "#667eea" }} />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Submit Button */}
              <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                <SubmitButton
                  variant="contained"
                  size="large"
                  onClick={handleSubmit}
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={24} color="inherit" /> : <SaveIcon />}
                >
                  {loading ? "Saving..." : "Add Customer"}
                </SubmitButton>
              </Box>
            </Box>
          </StyledCard>
        </Fade>
      </Container>
    </GradientBackground>
  );
};

export default CustomerForm;