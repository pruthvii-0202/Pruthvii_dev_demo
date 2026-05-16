import React, { useState } from 'react';
import { Button, Alert } from 'shadcn-ui';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from '../../lib/api';

const schema = z.object({
  lead_id: z.number().int().positive().nonnegative().required('Lead ID is required.')
});

const MissedFollowUpTracking = () => {
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      await api.post('/missed_follow_ups', data);
      setSuccessMessage('Missed follow-up flagged successfully.');
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setErrorMessage('Invalid lead ID.');
      } else {
        setErrorMessage('Network timeout, please retry.');
        setTimeout(() => handleSubmit(onSubmit)(), 1000);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input type="number" placeholder="Enter Lead ID" {...register('lead_id')} />
      {errors.lead_id && <Alert>{errors.lead_id.message}</Alert>}
      <Button type="submit" disabled={isLoading}>{isLoading ? 'Flagging...' : 'Flag Missed Follow-up'}</Button>
      {successMessage && <Alert status="success">{successMessage}</Alert>}
      {errorMessage && <Alert status="error">{errorMessage}</Alert>}
    </form>
  );
};

export default MissedFollowUpTracking;