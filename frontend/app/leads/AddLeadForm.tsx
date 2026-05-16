import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input, Button, Toast } from '@/components/ui';
import { addLead } from '@/lib/api';

const schema = z.object({
  customer_name: z.string().min(1, 'Customer name is required.'),
  email: z.string().email('Valid email is required.'),
  phone_number: z.string().min(1, 'Phone number is required.'),
});

const AddLeadForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });
  const [toastMessage, setToastMessage] = React.useState('');

  const onSubmit = async (data) => {
    try {
      await addLead(data);
      setToastMessage('Lead successfully added!');
    } catch (error) {
      if (error.response) {
        // Handle error response
        setToastMessage(error.response.data.message);
      } else {
        setToastMessage('Network error. Please try again.');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input placeholder="Enter customer name" {...register('customer_name')} />
      {errors.customer_name && <p>{errors.customer_name.message}</p>}
      <Input type="email" placeholder="Enter email" {...register('email')} />
      {errors.email && <p>{errors.email.message}</p>}
      <Input placeholder="Enter phone number" {...register('phone_number')} />
      {errors.phone_number && <p>{errors.phone_number.message}</p>}
      <Button type="submit" disabled={isSubmitting}>Add Lead</Button>
      {toastMessage && <Toast message={toastMessage} />}
    </form>
  );
};

export default AddLeadForm;