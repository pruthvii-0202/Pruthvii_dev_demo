import React, { useState } from 'react';
import { Button, Toast } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { fetchWrapper } from '@/lib/api';

const tagLeadSchema = z.object({
    tag: z.enum(['Hot', 'Warm', 'Cold']).nonempty('Please select a tag.')
});

type FormData = z.infer<typeof tagLeadSchema>;

const TagLead: React.FC<{ leadId: string }> = ({ leadId }) => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const { register, handleSubmit } = useForm<FormData>({
        resolver: zodResolver(tagLeadSchema)
    });

    const onSubmit = async (data: FormData) => {
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await fetchWrapper.post(`/api/v1/leads/${leadId}/tag`, data);
            setSuccess('Lead tagged successfully.');
        } catch (err) {
            if (err.status === 400) {
                setError(err.message);
            } else if (err.status === 403) {
                setError('Unauthorized.');
            } else {
                setError('Request failed, please try again.');
                setTimeout(() => onSubmit(data), 1000);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <label htmlFor="tag">Tag</label>
            <select {...register('tag')} className="border rounded p-2">
                <option value="">Select Tag</option>
                <option value="Hot">Hot</option>
                <option value="Warm">Warm</option>
                <option value="Cold">Cold</option>
            </select>
            {error && <p className="text-red-500">{error}</p>}
            {success && <Toast message={success} />}
            <Button type="submit" disabled={loading} loading={loading}>Tag Lead</Button>
        </form>
    );
};

export default TagLead;