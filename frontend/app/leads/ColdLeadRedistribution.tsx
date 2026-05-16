import { useState } from 'react';
import { Button, Toast } from 'shadcn';
import { useApi } from '@/lib/api';

const ColdLeadRedistribution = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const api = useApi();

  const handleReassign = async () => {
    setLoading(true);
    setError('');

    try {
      await api.post('/api/v1/leads/reassign_cold', { tenant_id: 1 });
      Toast('Cold leads have been successfully reassigned.');
    } catch (err) {
      setError('Failed to reassign cold leads, please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleReassign} disabled={loading}>
        {loading ? 'Reassign Cold Leads...' : 'Reassign Cold Leads'}
      </Button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default ColdLeadRedistribution;