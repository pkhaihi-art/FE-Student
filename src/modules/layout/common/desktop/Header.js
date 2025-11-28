import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";

import Drop from "../../../../components/test/elements/Drop/Drop";
import Links from "../../../../components/test/elements/Links/Links";
import Logo from "../../../../components/test/elements/Logo/Logo";
import Profile from "../../../../components/test/elements/Profile/Profile";
import Search from "../../../../components/test/elements/Search/Search";
function Header() {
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
            <Container maxWidth="xl" >
                <Toolbar disableGutters>
                    <Logo />
                    <Drop />
                    <Links />
                    <Search />
                    <Profile/>
                </Toolbar>
            </Container>
        </AppBar>
    );
}
export default Header;
