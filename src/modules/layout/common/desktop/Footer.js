import React from 'react';
import Divider from '@mui/material/Divider';

import Company from '../../../../components/test/elements/Company/Company';
import Edu from '../../../../components/test/elements/Edu/Edu';

import './Footer.css';
const Footer = () => {
    return (
        <div className="mo">
            <div className="aallll">
                <div className="main">
                    <Edu />
                </div>
                <div className="aas">
                    <Company />
                </div>
                <Divider />
            </div>
            <div className="end">
                <p className="sop">Copyrights ©2023 Webestica. All rights reserved. </p>
                <div className="of">
                    <p>Terms of use </p>
                    <p>Privacy policy</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;
