import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Toast } from '@/components/ui';
import { updateStage } from '@/lib/api';

const schema = z.object({
  stage_name: z.enum(["Exploration", "Booking", "Closed"]).nonempty("Please select a stage")
});

const StageManagement = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });
  const [message, setMessage] = useState('');

  const onSubmit = async (data) => {
    try {
      await updateStage(data);
      setMessage('Lead stage updated successfully.');
    } catch (error) {
      setMessage('You do not have permission to perform this action');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input {...register('stage_name')} placeholder="Select Stage" />
        {errors.stage_name && <span>{errors.stage_name.message}</span>}
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Updating...' : 'Update Stage'}</Button>
      </form>
      {message && <Toast message={message} />}
    </div>
  );
};

export default StageManagement;