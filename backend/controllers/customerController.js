import Customer from "../models/customerModel.js";

// Helper: Add months to a date
function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

// ----------------- ADD CUSTOMER -----------------
export const addCustomer = async (req, res) => {
  try {
    const data = req.body;

    const firstService = addMonths(data.commissionedDate, 6);
    const secondService = addMonths(firstService, 6);
    const thirdService = addMonths(secondService, 6);

    const firstAgreement = addMonths(data.commissionedDate, 12);
    const secondAgreement = addMonths(firstAgreement, 12);
    const thirdAgreement = addMonths(secondAgreement, 12);

    const newCustomer = new Customer({
      ...data,
      firstService,
      secondService,
      thirdService,
      firstAgreement,
      secondAgreement,
      thirdAgreement,
      lastServiceDone: null
    });

    await newCustomer.save();
    res.status(201).json({ message: "Customer added", customer: newCustomer });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ----------------- GET ALL CUSTOMERS -----------------
export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ----------------- GET SINGLE CUSTOMER -----------------
export const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ----------------- UPDATE CUSTOMER -----------------
export const updateCustomer = async (req, res) => {
  try {
    const data = req.body;
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    // -----------------------------
    // Handle commissionedDate update
    // -----------------------------
    if (data.commissionedDate) {
      customer.commissionedDate = new Date(data.commissionedDate);
      customer.firstService = addMonths(customer.commissionedDate, 6);
      customer.secondService = addMonths(customer.firstService, 6);
      customer.thirdService = addMonths(customer.secondService, 6);

      customer.firstAgreement = addMonths(customer.commissionedDate, 12);
      customer.secondAgreement = addMonths(customer.firstAgreement, 12);
      customer.thirdAgreement = addMonths(customer.secondAgreement, 12);
    }

    // -----------------------------
    // Handle manual service date updates
    // -----------------------------
    if (data.firstService) {
      customer.firstService = new Date(data.firstService);
      customer.secondService = addMonths(customer.firstService, 6);
      customer.thirdService = addMonths(customer.secondService, 6);
    }
    if (data.secondService) {
      customer.secondService = new Date(data.secondService);
      customer.thirdService = addMonths(customer.secondService, 6);
    }
    if (data.thirdService) {
      customer.thirdService = new Date(data.thirdService);
    }

    // Agreement updates
    if (data.firstAgreement) {
      customer.firstAgreement = new Date(data.firstAgreement);
      customer.secondAgreement = addMonths(customer.firstAgreement, 6);
      customer.thirdAgreement = addMonths(customer.secondAgreement, 6);
    }
    if (data.secondAgreement) {
      customer.secondAgreement = new Date(data.secondAgreement);
      customer.thirdAgreement = addMonths(customer.secondAgreement, 6);
    }
    if (data.thirdAgreement) {
      customer.thirdAgreement = new Date(data.thirdAgreement);
    }

    // -----------------------------
    // Update other fields
    // -----------------------------
    customer.jobNo = data.jobNo || customer.jobNo;
    customer.clientName = data.clientName || customer.clientName;
    customer.address = data.address || customer.address;
    customer.contactNumber = data.contactNumber || customer.contactNumber;
    customer.capacity = data.capacity || customer.capacity;
    customer.jobStartDate = data.jobStartDate || customer.jobStartDate;
    customer.jobFinishedDate = data.jobFinishedDate || customer.jobFinishedDate;
    customer.additionalNote = data.additionalNote || customer.additionalNote;
    customer.lastServiceDone = data.lastServiceDone || customer.lastServiceDone;

    await customer.save();
    res.status(200).json({ message: "Customer updated", customer });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ----------------- DELETE CUSTOMER -----------------
export const deleteCustomer = async (req, res) => {
  try {
    const deletedCustomer = await Customer.findByIdAndDelete(req.params.id);
    if (!deletedCustomer) return res.status(404).json({ message: "Customer not found" });

    res.status(200).json({ message: "Customer deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
