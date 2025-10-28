import { array, date, mixed, number, object, string } from "yup";

export const schema = object({
  postCode: string().required(),
  address: string().required(),
  city: string().required(),
  namePremises: string().required(),
  photo: string().required(),
  responsiblePerson: string().required(),
  personsConsulted: string().required(),
  assessor: string().required(),
  reportValidatedBy: string().required(),
  dateFireRiskAssessment: date().required(),
  datePreviousFireRiskAssessment: date().required(),
  suggestedDateForReview: date().required(),
});
