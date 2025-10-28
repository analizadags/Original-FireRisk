import {mixed, object, ref, string} from 'yup';

export const schema = object().shape({
  firstName: string().min(2).required(),
  lastName: string().min(2).required(),
  email: string().email('Incorrect email').required(),
});

export const caseRegExp = new RegExp(/[A-Za-z]{1,}/g); // Matches at least one lowercase and one uppercase character
export const numberRegExp = new RegExp(/\d{1}/g); // Matches at least one digit (0-9)

export const schemaSecure = object({
  password: string()
    .min(8, 'Minimum 8 characters')
    .matches(caseRegExp, 'Must contain both uppercase and lowercase characters')
    .matches(numberRegExp, 'Must contain at least 1 number')
    .required('Password is required'),
  confirmPassword: string()
    .oneOf([ref('password')], 'Passwords match')
    .required('Confirm password is required'),
});
