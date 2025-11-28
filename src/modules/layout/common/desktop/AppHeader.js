import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useForm } from '@components/common/elements/Form';
import { appAccount } from '@constants';
import apiConfig from '@constants/apiConfig';
import useFetch from '@hooks/useFetch';
import useFetchAction from '@hooks/useFetchAction';
import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import { accountActions } from '@store/actions';
import { Buffer } from 'buffer';

import Drop from "../../../../components/test/elements/Drop/Drop";
import Links from "../../../../components/test/elements/Links/Links";
// Import các components tương ứng của bạn
import Logo from "../../../../components/test/elements/Logo/Logo";
import Profile from "../../../../components/test/elements/Profile/Profile";
import Search from "../../../../components/test/elements/Search/Search";

import styles from './AppHeader.module.scss';

window.Buffer = window.Buffer || Buffer;

const AppHeader = ({ profile, collapsed, onCollapse }) => {

    const base64Credentials = Buffer.from(`${appAccount.APP_USERNAME}:${appAccount.APP_PASSWORD}`).toString('base64');
    const { execute, loading } = useFetch({
        ...apiConfig.account.loginBasic,
        authorization: `Basic ${base64Credentials}`,
    });

    const { execute: executeGetProfile } = useFetchAction(accountActions.getProfile, {
        loading: useFetchAction.LOADING_TYPE.APP,
    });

    return (
        <AppBar
            position="static"
            sx={{
                backgroundColor: "white",
                boxShadow: "none",
                height: "100px",
                padding: 2,
            }}
        >
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Logo />
                    <Drop />
                    <Links />
                    <Search />
                    <Profile />
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default AppHeader;
