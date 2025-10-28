import {object, string} from 'yup';

export const schema = object({
  code: string().min(6).required(),
});
