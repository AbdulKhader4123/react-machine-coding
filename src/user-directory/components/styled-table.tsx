import { styled } from '@mui/material/styles';

// Create a styled component for the table
const StyledTable = styled('table')({
  // Your CSS goes here, written as a JS object
  tableLayout: 'fixed',
  width: '100%',
  borderCollapse: 'collapse',

  // Target specific child elements (if needed)
  '& th': {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '12px 15px',
    textAlign: 'left',
    textTransform: 'uppercase',
    fontSize: '0.8rem',
  },

  // Target odd/even rows
  '& tbody tr:nth-child(even)': {
    backgroundColor: '#f9f9f9',
  },

  '& tbody tr:hover': {
    backgroundColor: '#e0e0e0',
    cursor: 'pointer',
  },
});

export const StyledUserTable = ({ children }: any) => {
  return (
    <StyledTable>
      {children}
    </StyledTable>
  );
};