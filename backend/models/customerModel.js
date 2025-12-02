import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  jobNo: String,
  clientName: String,
  address: String,
  contactNumber: String,
  capacity: String,
  jobStartDate: Date,
  jobFinishedDate: Date,
  commissionedDate: Date,
  additionalNote: String,

  // AUTO CALCULATED
  firstService: Date,
  secondService: Date,
  thirdService: Date,

  firstAgreement: Date,
  secondAgreement: Date,
  thirdAgreement: Date,

  lastServiceDone: Date
});

export default mongoose.model("Customer", customerSchema);
