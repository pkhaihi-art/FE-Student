import React from "react";

import "./Company.css";

const Company = () => {
    const arr = [ "Company", "About Us", "Contact Us", "News and Blogs", "Library", "Career" ];
    const arr1 = [ "Community", "Documentation", "FAQ", "Forum", "Sitemap" ];
    const arr2 = [ "Teaching", "Become a Teacher", "How-to Guide", "Terms & Conditions" ];

    const arr3 = [
        "Contact",
        "Toll free: +1234 568 963",
        "Email: example@gmail.com",
        { img: "img/app-store.png" },
        { img: "img/google-play.png" },
    ];

    return (
        <div className="Merr">
            {/* SECTION 1 */}
            <div className="childa1">
                {arr.map((e, i) => (
                    <h5 key={i}>{e}</h5>
                ))}
            </div>

            {/* SECTION 2 */}
            <div className="childa2">
                {arr1.map((e, i) => (
                    <h5 key={i}>{e}</h5>
                ))}
            </div>

            {/* SECTION 3 */}
            <div className="childa3">
                {arr2.map((e, i) => (
                    <h5 key={i}>{e}</h5>
                ))}
            </div>

            {/* SECTION 4 (images handled separately) */}
            <div className="childa4">
                {arr3.map((e, i) => (
                    typeof e === "string" ? (
                        <h5 key={i}>{e}</h5>
                    ) : (
                        <img key={i} src={e.img} alt="store" className="storeIcon" />
                    )
                ))}
            </div>
        </div>
    );
};

export default Company;
