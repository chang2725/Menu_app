import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import '../css/nav.css'
import { styled } from '@mui/system';

// Sample data array
const data = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  img: `/img/${index + 1}.jpg`,
  title: `Card ${index + 1}`,
  description: `Description for card ${index + 1}`,
}));
const HorizontalScrollableGrid = ({ onButtonClick }) => {
  const topRow = data.filter((_, index) => index % 2 === 0);
  const bottomRow = data.filter((_, index) => index % 2 !== 0);
  const CustomScrollBox = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    overflowX: 'auto',
    width: '100%',
    '::-webkit-scrollbar': {
      width: '4px',
    },
    '::-webkit-scrollbar-thumb': {
      backgroundColor: 'e0e0e0', // Your color
      borderRadius: '2px',
    },
    '::-webkit-scrollbar-track': {
      backgroundColor: 'none', // Your color
    },
  }));
  return (
    <CustomScrollBox>
      {/* Top Row */}
      <Box sx={{ display: 'flex', flexDirection: 'row', mb: 2 }}>
        {topRow.map((item) => (
          <Box key={item.id} sx={{ width: '850px', mr: 2 }}>
            <Paper onClick={() => onButtonClick(item.id)} className='filter' elevation={3} sx={{ p: 1, width: '150px' }}>
              <center>
                <img src={item.img} alt='dish' width={'50rem'} height={"50rem"} />
                <Typography variant="h6">{item.title}</Typography>
              </center>
            </Paper>
          </Box>
        ))}
      </Box>

      {/* Bottom Row */}
      <Box sx={{ display: 'flex', flexDirection: 'row' }}>
        {bottomRow.map((item) => (
          <Box key={item.id} sx={{ width: '450px', mr: 2 }}>
            <Paper onClick={() => onButtonClick(item.id)} className='filter' elevation={3} sx={{ p: 1, width: '150px' }}>
              <center>
                <img src={item.img} alt='dish' width={'50rem'} height={"50rem"} />
                <Typography variant="h6">{item.title}</Typography>
              </center>
            </Paper>
          </Box>
        ))}
      </Box>
    </CustomScrollBox>);
};

export default HorizontalScrollableGrid;
