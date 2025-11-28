import React from "react";
import { Grid } from "@mui/material";

import Box from "../../elements/Box/Box";
import BoxTwo from "../../elements/BoxTwo/BoxTwo";
import Carousel from "../../elements/Carousal/Carousal";
import Social from "../../elements/Social/Social";
import Ward from "../../elements/Ward/Ward";

import "./About.css";

const About = () => {
    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={12} style={{ height: "730px" }}>
                    <Box />
                </Grid>
                <Grid item xs={12} style={{ height: "830px" }}>
                    <BoxTwo />
                </Grid>

                <Grid item xs={12} className="soi" style={{ height: "350px" }}>
                    <Social />
                </Grid>
                <Grid item xs={12} className="soi" style={{ height: "550px" }}>
                    <div className="CarANDwar">
                        <Ward />
                        <Carousel />
                    </div>
                </Grid>
            </Grid>
        </>
    );
};

export default About;
