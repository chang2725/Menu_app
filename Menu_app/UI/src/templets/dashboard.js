import React, { useEffect } from 'react';
import { Box, Grid, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState } from 'react';
import axios from 'axios';
import { PieChart } from '@mui/x-charts/PieChart';


const Item = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(2),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

const Dashboard = () => {
    const [income, setIncome] = useState(null);  // Initialize with a default value like null or an empty array
    const [expanse, setExpanse] = useState(null);  // Initialize with a default value

    useEffect(() => {
        // Define an async function to fetch data
        const fetchData = async () => {
            try {
                const response = await axios.get("http://localhost:8080/admin/admin");
                console.log(response);
                const data = response.data;
                setIncome(data.income);  // Make sure `data.income` exists
                setExpanse(data.expanse);  // Make sure `data.expanse` exists
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        // Call the async function
        fetchData();
    }, []);
    return (
        <Box component="main" sx={{ flexGrow: 1, p: 2 }}>
            {/* First Box with row layout at large screen sizes */}
            <Grid container spacing={2}>
                {/* For large screens (md and up), display 3 items in a row; for small screens, stack them vertically */}
                <Grid item xs={12} sm={6} md={4}>
                    <Item className='con'>{income}</Item>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Item className='con'>{expanse}</Item>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Item className='con'>3</Item>
                </Grid>
            </Grid>
            <br />
            <Grid container spacing={2}>
                {/* For large screens (md and up), take up 8/12 of the width and 3/12 for the second; for small screens, stack */}
                <Grid item xs={12} sm={12} md={8}>
                    <Item className='con2'>1</Item>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Item className='con2'>
                        <PieChart
                            series={[
                                {
                                    data: [
                                        { id: 0, value: income, label: 'income' },
                                        { id: 1, value: expanse, label: 'expanse' },
                                    ],
                                    innerRadius: 30,
                                    outerRadius: 100,
                                    paddingAngle: 5,
                                    cornerRadius: 5,
                                    width:10,
                                    height:10,
                                },
                            ]}
                        />
                    </Item>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Dashboard;
