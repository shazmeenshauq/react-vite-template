import * as yup from 'yup';
import { NAME_REGEX } from './regex';
import { ERRORS } from '@constants/enums/errors';

export const STRING_OPTIONAL = yup.string().optional();
export const VALIDATE_USERNAME = yup
  .string()
  .matches(NAME_REGEX, ERRORS.INVALID_USERNAME)
  .required(ERRORS.INVALID_USERNAME) // can be any message
  .min(3, ERRORS.INVALID_USERNAME); //can be any message
