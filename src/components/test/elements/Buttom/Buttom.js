import * as React from 'react';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Box from '@mui/material/Box';

export default function SimpleBottomNavigation() {
    const [ value, setValue ] = React.useState(0);

    return (
        <Box sx={{ width: 500 }}>
            <BottomNavigation
                showLabels
                value={value}
                onChange={(event, newValue) => {
                    setValue(newValue);
                }}
            >
                <BottomNavigationAction   icon={<CheckCircleOutlineIcon /> }label="Learn with experts" />
                <BottomNavigationAction icon={<CheckCircleOutlineIcon /> }label="Get certificate"/>
                <BottomNavigationAction icon={<CheckCircleOutlineIcon /> }label="Get membership"/>
            </BottomNavigation>
        </Box>
    );
}