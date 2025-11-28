import React from "react";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import DataObjectIcon from "@mui/icons-material/DataObject";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import GridViewIcon from "@mui/icons-material/GridView";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import LockClockIcon from "@mui/icons-material/LockClock";
import LoginIcon from "@mui/icons-material/Login";
import PaidIcon from "@mui/icons-material/Paid";
import ReceiptIcon from "@mui/icons-material/Receipt";
import SettingsIcon from "@mui/icons-material/Settings";
import StorefrontIcon from "@mui/icons-material/Storefront";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";

import "./Data.css";
const Data = () => {
    const info = [
        { icon: <GridViewIcon />, name: "Dashboard" },
        { icon: <SettingsIcon />, name: "Settings" },
        { icon: <SubscriptionsIcon />, name: "Subscriptions" },
        { icon: <DeleteOutlineIcon />, name: "Delet Profile" },
        { icon: <StorefrontIcon />, name: "Wishlist" },

        { icon: <DataObjectIcon />, name: "My courses" },
        { icon: <ReceiptIcon />, name: "Resume" },
        { icon: <HelpOutlineIcon />, name: "Quiz" },
        { icon: <PaidIcon />, name: "Payment Info" },
        { icon: <AutoFixHighIcon />, name: "Edit Profile" },
        { icon: <LoginIcon />,name: "Sign Out" },
        { icon: <LockClockIcon />, name: "Lock" },
    ];

    return (
        <div>
            <div className="info">
                {info.map((e) => (
                    <div className="Inf">
                        <div> {e.icon} </div> <div>{e.name} </div>{" "}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Data;
