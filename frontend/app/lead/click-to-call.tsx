import React, { useState } from 'react';
import { Button, Toast, Alert, Spinner } from 'shadcn';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import api from '../../lib/api';

const callSchema = z.object({
  lead_id: z.number().min(1, { message: 'Invalid lead ID' })
});

const ClickToCall = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(callSchema) });

  const onSubmit = async (data: { lead_id: number }) => {
    setLoading(true);
    setError('');
    setSuccess(false);
    try {
      const response = await api.post('/calls', data);
      setSuccess(true);
      Toast.show('Call initiated successfully.');
    } catch (error) {
      if (error.response?.status === 429) {
        setError('Rate limit exceeded. Please try again later.');
      } else {
        setError('Network issue. Please try again.');
        setTimeout(async () => {
          try {
            const response = await api.post('/calls', data);
            setSuccess(true);
            Toast.show('Call initiated successfully.');
          } catch (e) {
            setError('Network issue. Please try again.');
          }
        }, 1000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input type="number" {...register('lead_id')} placeholder="Enter lead ID" />
      {errors.lead_id && <p>{errors.lead_id.message}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? <Spinner /> : 'Call Lead'}
      </Button>
      {error && <Alert>{error}</Alert>}
      {success && <Toast>Call initiated successfully.</Toast>}
    </form>
  );
};

export default ClickToCall;