const links = {
    "guitar-hanger": "https://www.amazon.co.uk/dp/B08B5QPY6V/",
    "uno-no-mercy": "https://www.ebay.co.uk/itm/178177089011",
    "big-mug": "https://www.amazon.co.uk/Ximoryn-mug-servings-microwave-dishwasher/dp/B0H2N4Y7B4/",
    "200pcs-poker-set": "https://www.amazon.co.uk/Global-Gizmos-Poker-Aluminium-Pieces/dp/B004PU6XZC/",
    "2kg-extinguisher": "https://www.ebay.co.uk/itm/178088979777",
    "100key-macropad": "https://www.amazon.co.uk/Keychron-Programmable-Customizable-Shine-Through-Hot-Swappable/dp/B0H4QKDL14/",
    "pc-build": "https://uk.pcpartpicker.com/list/dFY3H3",
    "x32-rack": "https://www.thomann.co.uk/behringer_x32_rack.htm",
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (links[id]) {
    window.location.replace(links[id]);
} else {
    document.body.textContent = "Link not found.";
}