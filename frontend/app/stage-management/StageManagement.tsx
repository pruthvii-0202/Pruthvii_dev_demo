import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Toast } from '../../components/ui';

const stageSchema = z.object({
    stage_name: z.enum(['Exploration', 'Booking', 'Closed']).nonempty('Please select a stage'),
});

const StageManagement: React.FC = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(stageSchema),
    });
    const [toastMessage, setToastMessage] = useState('');

    const onSubmit = async (data: { stage_name: string }) => {
        try {
            const response = await fetch('/api/v1/stage-management', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                throw new Error('You do not have permission to perform this action');
            }
            setToastMessage('Lead stage updated successfully.');
        } catch (error) {
            setToastMessage(error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Input type="select" label="Stage Name" {...register('stage_name')} placeholder="Select Stage" />
            {errors.stage_name && <span>{errors.stage_name.message}</span>}
            <Button type="submit" disabled={isSubmitting}>Update Stage</Button>
            {toastMessage && <Toast message={toastMessage} />}
        </form>
    );
};

export default StageManagement;