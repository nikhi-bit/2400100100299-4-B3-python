import React from 'react';
import './Campus.css';

const Campus = () => {
    return (
        <section id="campus" className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="title-underline">Campus Life</h2>
                    <p>Experience a vibrant and dynamic environment that fosters creativity, collaboration, and personal growth.</p>
                </div>
                <div className="campus-grid text-center" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    <div className="campus-card">
                        <h3>Library & Resources</h3>
                        <p>Access our vast collection of books, journals, and digital resources.</p>
                    </div>
                    <div className="campus-card">
                        <h3>Sports Complex</h3>
                        <p>State-of-the-art facilities for indoor and outdoor sports.</p>
                    </div>
                    <div className="campus-card">
                        <h3>Hostels</h3>
                        <p>Comfortable and secure residential facilities for students.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Campus;
