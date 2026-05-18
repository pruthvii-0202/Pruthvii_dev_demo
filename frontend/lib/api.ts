export const updateStage = async (data) => {
  const response = await fetch('/api/v1/stage-management', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error("Failed to update stage");
  return await response.json();
};