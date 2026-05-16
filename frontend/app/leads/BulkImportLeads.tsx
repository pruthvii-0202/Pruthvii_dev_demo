'use client';
import React, { useState } from 'react';
import { Button, Input, Toast } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  file: z.instanceof(File).refine((file) => ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/csv'].includes(file.type), { message: 'File is required and must be in Excel/CSV format.' })
});

const BulkImportLeads = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append('file', data.file);
      await fetch('/api/v1/leads/import', { method: 'POST', body: formData });
      setSuccess(true);
    } catch (err) {
      setError('Failed to import leads. Check the file format or required fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input type="file" {...register('file')} placeholder="Select an Excel or CSV file" />
      <Button type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Upload Leads'}</Button>
      {error && <Toast title="Error" description={error} />}
      {success && <Toast title="Success" description="Leads imported successfully." />}
    </form>
  );
};

export default BulkImportLeads;