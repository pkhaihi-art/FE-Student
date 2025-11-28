import React, { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
const pages = [
    "Home",
    "About",
    "Contact",
    "Courses",
    "Events",
    // eslint-disable-next-line react/jsx-key
    <MoreHorizIcon />,
];
function Links() {
    const [ isMobile, setIsMobile ] = useState(false);
    const navigate=useNavigate();
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        handleResize(); // Check on initial render

        window.addEventListener("resize", handleResize); // Add event listener for window resize
        return () => {
            window.removeEventListener("resize", handleResize); // Clean up event listener on component unmount
        };
    }, []);
    const handleOpenNavMenu = (event) => {
        event.preventDefault();
    };
    const handleCloseNavMenu = (e) => {
        e.preventDefault();
        navigate(e.target.innerText);
    };
    return (
        <>
            {isMobile && (
                <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
                    <IconButton
                        size="large"
                        aria-label="account of current user"
                        aria-controls="menu-appbar"
                        aria-haspopup="true"
                        onClick={handleOpenNavMenu}
                        color="black"
                    >
                        <MenuIcon />
                    </IconButton>
                    <Menu
                        id="menu-appbar"
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "left",
                        }}
                        keepMounted
                        transformOrigin={{
                            vertical: "top",
                            horizontal: "left",
                        }}
                        onClose={handleCloseNavMenu}
                        sx={{
                            display: { xs: "block", md: "none", color: "black" },
                        }}
                    >
                        {pages.map((page) => (
                            <MenuItem
                                href={page}
                                key={page}
                                onClick={handleCloseNavMenu}
                                sx={{
                                    width: "250px",
                                }}
                            >
                                <Typography
                                    textAlign="center"
                                    sx={{
                                        color: "#747579",
                                        textTransform: "uppercase",
                                        "&:hover": {
                                            fontWeight: "bold",
                                            color: "#FC6C46",
                                        },
                                    }}
                                >
                                    {page}
                                </Typography>
                            </MenuItem>
                        ))}
                    </Menu>
                </Box>
            )}

            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
                {pages.map((page) => (
                    <Button
                        href={page}
                        key={page}
                        onClick={handleCloseNavMenu}
                        sx={{
                            my: 2,
                            color: "#747579",
                            fontWeight: "bold",
                            display: "block",
                            marginRight: "3px",
                            marginLeft: "12px",
                            "&:hover": {
                                fontWeight: "bold",
                                color: "#FC6C46",
                                backgroundColor: "transparent",
                            },
                        }}
                    >
                        {page}
                    </Button>
                ))}
            </Box>
        </>
    );
}

export default Links;

