import React from 'react';
import Grid from "@mui/material/Grid";

import Accor from '../../elements/Accor/Accor';
import EVE from '../../elements/EVE/EVE';
import Tool from '../../elements/Tool/Tool';

import './Events.css';
const Events = () => {
    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={12} md={12} style={{ height: "1150px" }}>
                    <EVE/>
                </Grid>
                <Grid item xs={12} style={{ height: "500" }}>
                    <Accor/>
                </Grid>
                <Grid item xs={12} style={{ height: "200px" }}>
                    <Tool/>
                </Grid>

            </Grid>
        </>
    );
};

export default Events;
