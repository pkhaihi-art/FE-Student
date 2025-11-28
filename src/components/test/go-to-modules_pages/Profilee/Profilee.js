import React from "react";
import { Button } from "@mui/material";

import AboutMe from "../../elements/AboutMe/AboutMe";
import Data from "../../elements/Data/Data";
import Inform from "../../elements/Inform/Inform";
import Linked from "../../elements/Linked/Linked";
import View from "../../elements/View/View";

import "./Profilee.css";
const Profilee = () => {
    return (
        <div>
            <div className="one-div">
                <img src="img/iop.png" alt=".." className="imh" />

                <div>
                    <div className="opn">
                        <img src="img/profileimg.jpg" alt=".." className="pr" />
                        <h2 className="wo">Lori Stevens</h2>
                    </div>
                </div>
            </div>
            {/* ------ */}
            <div className="koi">
                <Data />
                <div className="div">
                    <View />

                    <div className="learning">
                        <div className="omr">
                            <img src="img/profileimg.jpg" className="imk" alt="" />
                            <Button variant="contained" component="label" className="bn">
                Chang Img
                                <input type="file" hidden />
                            </Button>
                        </div>
                    </div>
                    <div>
                        <Inform />
                    </div>
                </div>
            </div>
            {/* ===================== */}
            <AboutMe />
        </div>
    );
};

export default Profilee;
