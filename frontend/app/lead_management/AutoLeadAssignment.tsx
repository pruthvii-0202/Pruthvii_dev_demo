import { useState } from 'react';
import { Button, Notification, Toast } from '@/components/ui';
import api from '@/lib/api';

const AutoLeadAssignment = () => {
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState('');

  const handleAssignLeads = async () => {
    setLoading(true);
    try {
      await api.post('/api/v1/lead_assignments', {});
      setNotification('Leads assigned successfully.');
    } catch (error) {
      setNotification('Failed to assign leads. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <Button onClick={handleAssignLeads} disabled={loading}>
        {loading ? 'Assigning...' : 'Trigger Lead Assignment'}
      </Button>
      {notification && <Toast message={notification} />}
      {notification && <Notification title="Notification" description={notification} />}
    </div>
  );
};

export default AutoLeadAssignment;