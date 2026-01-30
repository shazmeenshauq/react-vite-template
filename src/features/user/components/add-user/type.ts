import { VALIDATE_USERNAME } from '@utils/validations';
import * as yup from 'yup';

export const addUserSchema = yup.object().shape({
  username: VALIDATE_USERNAME,
});

export const addUserInitialValues = {
  username: '',
};
