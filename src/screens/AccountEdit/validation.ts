import { object, string } from "yup";

export const schema = object({
  fullName: string().required(),
  businessName: string().required(), // Corrected spelling
  contactNumber: string().required(),
  address: string().required(),
  country: string().required(),
  logo: string().required(),
  city: string().required(),
  province: string().required(),
  postCode: string().required(),
});
