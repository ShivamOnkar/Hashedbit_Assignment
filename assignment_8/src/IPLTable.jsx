import React, { useEffect, useState } from 'react';

const IPLTable = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://my-json-server.typicode.com/FreSauce/json-ipl/data')
      .then((response) => response.json())
      .then((data) => {
        const sortedData = data.sort((a, b) => parseFloat(a.NRR) - parseFloat(b.NRR));
        setTeams(sortedData);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div style={styles.container}>
      <h2>IPL 2022 Points Table</h2>
      {loading ? (
        <p>Loading data...</p>
      ) : (
        <table style={styles.table}>
      <thead>
  <tr>
    <th style={styles.th}>Position</th>
    <th style={styles.th}>Team</th>
    <th style={styles.th}>Matches</th>
    <th style={styles.th}>Won</th>
    <th style={styles.th}>Lost</th>
    <th style={styles.th}>NRR</th>
    <th style={styles.th}>Points</th>
  </tr>
</thead>
<tbody>
  {teams.map((team, index) => (
    <tr key={team.Team}>
      <td style={styles.td}>{index + 1}</td>
      <td style={styles.td}>{team.Team}</td>
      <td style={styles.td}>{team.Matches}</td>
      <td style={styles.td}>{team.Won}</td>
      <td style={styles.td}>{team.Lost}</td>
      <td style={styles.td}>{team.NRR}</td>
      <td style={styles.td}>{team.Points}</td>
    </tr>
  ))}
</tbody>

        </table>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
  },
 table: {
  margin: '0 auto',
  borderCollapse: 'collapse',
  width: '90%',
  boxShadow: '0 0 10px rgba(0,0,0,0.1)'
},
th: {
  backgroundColor: '#4CAF50',
  color: 'white',
  padding: '10px',
  border: '1px solid #ddd',
},
td: {
  padding: '10px',
  border: '1px solid #ddd',
},

};

export default IPLTable;
