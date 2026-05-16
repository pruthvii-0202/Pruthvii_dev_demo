import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Toast, DatePicker } from '@/components/ui';
import { useToast } from '@/hooks/useToast';
import { api } from '@/lib/api';

const schema = z.object({
  lead_id: z.string().min(1, 'Lead ID is required.'),
  follow_up_date: z.string().nonempty('Follow-up date is required.').refine(date => new Date(date) > new Date(Date.now() + 60 * 1000), { message: 'Follow-up date must be in the future.' })
});

const FollowUpScheduler: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });
  const { toast } = useToast();

  const onSubmit = async (data: any) => {
    try {
      await api.post('/follow_ups', data);
      toast.success('Follow-up created successfully.');
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.error);
      } else {
        toast.error('Network timeout, please try again.');
        setTimeout(() => handleSubmit(data)(), 1000);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register('lead_id')} label='Lead ID' placeholder='Enter Lead ID' error={errors.lead_id?.message} />
      <DatePicker {...register('follow_up_date')} label='Follow-up Date' error={errors.follow_up_date?.message} />
      <Button type='submit' disabled={isSubmitting}>{isSubmitting ? 'Loading...' : 'Schedule Follow-up'}</Button>
    </form>
  );
};

export default FollowUpScheduler;