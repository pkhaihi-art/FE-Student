import React from 'react';
import { Grid } from "@mui/material";

import Div from '../../elements/Div/Div';
import Divv from '../../elements/Divv/Divv';
import Fake from '../../elements/Fake/Fake';
import Partone from '../../elements/Partone/Partone';

import './Courses.css';
const Courses = () => {
    return (
        <div>
            <Grid container spacing={2}>
                <Grid item xs={12} className="soi" style={{ height: "40px" }}></Grid>
                <Grid className="partone" item xs={12} style={{ height: "320px" }}>
                    <Partone />
                </Grid>
                <Grid item xs={12} style={{ height: "1200px" }}>
                    <Fake />
                </Grid>

                <Grid item xs={12} className="soi" style={{ height: "400px" }}>
                    <div className='vbn'><Div/> <Divv/> </div>

                </Grid>
            </Grid>
        </div>
    );
};

export default Courses;
