import * as Yup from 'yup';

export const contactSchema = Yup.object({
  name: Yup.string().trim().min(2, 'Please enter your name.').required('Name is required.'),
  email: Yup.string().trim().email('Enter a valid email address.').required('Email is required.'),
  message: Yup.string().trim().min(20, 'Tell us a little more about the challenge.').required('Message is required.'),
});

export type ContactFormValues = Yup.InferType<typeof contactSchema>;
