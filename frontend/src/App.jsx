import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Card, CardContent, Typography } from '@mui/material';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    try {
      const resp = await axios.post('http://localhost:8000/recommend', { query: input });
      setResult(resp.data.recommendation);
    } catch (e) {
      setResult('Error fetching recommendation');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <Typography variant='h4' gutterBottom>Personalized Learning Path</Typography>
      <TextField
        label='Describe your learning goal'
        fullWidth
        multiline
        rows={4}
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <Button variant='contained' onClick={handleSubmit} style={{ marginTop: 10 }}>Get Recommendation</Button>
      {result && (
        <Card style={{ marginTop: 20 }}>
          <CardContent>
            <Typography variant='body1' component='pre'>{result}</Typography>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default App;
