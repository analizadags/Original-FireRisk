export interface ICountryRes {
  error: boolean;
  msg: string;
  data: ICountryWithCity[];
}
interface ICountryWithCity {
  iso2: string;
  iso3: string;
  country: string;
  cities: string[];
}

export interface ICitiesReq {
  country: string;
}
export interface ICitiesRes {
  error: boolean;
  msg: string;
  data: string[];
}

export interface IStatesRes {
  error: boolean;
  msg: string;
  data: IStateData;
}
interface IStateData {
  name: string;
  iso3: string;
  states: IState[];
}

export interface IState {
  name: string;
  state_code: string;
}
