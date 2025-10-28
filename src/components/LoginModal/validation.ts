import {object, string} from 'yup';

export const shcema = object().shape({
  email: string().email('Incorrect email').required(),
  password: string()
    .min(8, 'Password must be at least 8 characters long')
    .required(),
});
