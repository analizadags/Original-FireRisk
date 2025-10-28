import { IToken, IUser } from "@src/store/slice/userSlice";

export namespace AuthApiTypes {
  export interface ReqLogin {
    email: string;
    password: string;
  }
  export interface ResLogin {
    user: IUser;
    token: IToken;
  }

  export interface ReqRegister extends ReqLogin {
    firstName: string;
    lastName: string;
  }
  export interface ResRegister extends ResLogin {}

  export interface ReqSendCode extends Pick<ReqRegister, "email"> {}
  export interface ResSendCode {}

  export interface ReqResetPassword extends Pick<ReqRegister, "password"> {}
  export interface ResResetPassword {}

  export interface ReqVerifyCode extends Pick<ReqRegister, "email"> {
    code: string;
  }
  export interface ResVerifyCode {}

  export interface ReqRefresh {
    refresh_token: string;
  }
  export interface ResRefresh {
    access_token: string;
  }
}
