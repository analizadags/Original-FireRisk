import { IUser } from "@src/store/slice/userSlice";

export namespace UserApiTypes {
  export type ResGetUser = IUser;

  export type ReqEditUser = Partial<IUser>;

  export interface ReqBusiness {
    testname: string;
    number: string;
    addressLine: string;
    city: string;
    state: string;
    postCode: string;
  }
  export interface ReqCreateAssessment {
    name: string;
    propertyType: string;
    country: string;
    address: string;
    city: string;
    postcode: string;
    responsiblePerson: string;
    personsConsulted: string;
    accessor: string;
    reportValidatedBy: string;
    dateOfAssessment: string;
    dateOfPreviousAssessment: string;
    suggestedDateForReview: string;
  }
}
