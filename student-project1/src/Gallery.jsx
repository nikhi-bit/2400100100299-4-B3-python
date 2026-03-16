import React from "react";
import nikhil from "./nikhil.jpeg";   // import local image

function Gallery() {

const images = [
"https://www.united.ac.in/ucer/includes/img/ucer_campus_Who_We_Are.jpg",

"https://static.careers360.mobi/media/presets/500X333/colleges/social-media/media-gallery/5237/2019/3/12/Laboratory%20Of%20United%20College%20of%20Engineering%20and%20Research%20Allahabad_Laboratory.JPG",

"https://www.united.ac.in/ucer/includes/img/landscape/106.jpg",

nikhil   // use imported image
];

return (
<div className="page">

<h1>UCER College Gallery</h1>
<p>Some views of United College of Engineering & Research, Naini Allahabad</p>

<div className="gallery-container">

{images.map((img, index) => (
<div className="gallery-card" key={index}>
<img src={img} alt="UCER Campus" />
</div>
))}

</div>

</div>
);
}

export default Gallery;