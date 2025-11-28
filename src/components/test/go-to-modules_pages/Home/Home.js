import React from "react";
import Grid from "@mui/material/Grid";

import API from '../../elements/API/API';
import Card from "../../elements/Card/Card";
import Description from "../../elements/Description/Description";
import Message from "../../elements/Message/Message";
import Photo from "../../elements/Photo/Photo";
import Teaching from "../../elements/Teaching/Teaching";
const Home = () => {
    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={12} md={12} style={{ height: "600px" }}>
                    <Photo />
                    <Description />
                    <Message />
                </Grid>
                <Grid item xs={12} style={{ height: "500" }}>
                    <Card />
                </Grid>
                <Grid item xs={12} style={{ height: "1900px" }}>
                    <API />
                </Grid>
                <Grid item xs={12} style={{ height: "300px" }}>
                    <Teaching />
                </Grid>
                <Grid item xs={12} style={{ height: "0px" }}>
                    {/* Sec 6 */}
                </Grid>
            </Grid>
        </>
    );
};

export default Home;
