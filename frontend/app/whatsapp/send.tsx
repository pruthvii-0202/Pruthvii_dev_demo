'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Toast, Textarea } from '@/components/ui';
import { api } from '@/lib/api';

const schema = z.object({
  lead_id: z.string().uuid().nonempty({ message: 'Invalid lead ID.' }),
  message_content: z.string().nonempty({ message: 'Message content cannot be empty.' }),
});

type FormInputs = z.infer<typeof schema>;

const SendWhatsAppMessage: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }} = useForm<FormInputs>({
    resolver: zodResolver(schema),
  });

  const [toastMessage, setToastMessage] = useState<string>('');

  const onSubmit = async (data: FormInputs) => {
    try {
      const response = await api.post('/api/v1/whatsapp/send', data);
      setToastMessage('Message sent successfully!');
    } catch (error) {
      setToastMessage(`Failed to send message: ${error.response.data.error}`);
    }
  };

  return <form onSubmit={handleSubmit(onSubmit)}>
    <Input label="Lead ID" {...register('lead_id')} placeholder="Enter lead ID" error={errors.lead_id?.message} />
    <Textarea label="Message" {...register('message_content')} placeholder="Type your message here" error={errors.message_content?.message} />
    <Button type="submit" disabled={isSubmitting}>Send Message</Button>
    {toastMessage && <Toast message={toastMessage} />}
  </form>;
};
export default SendWhatsAppMessage;