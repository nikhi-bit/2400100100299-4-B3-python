import React from 'react';
import './Admissions.css';

const Admissions = () => {
    return (
        <section id="admissions" className="section section-bg-alt">
            <div className="container">
                <div className="section-header">
                    <h2 className="title-underline">Admissions 2024-25</h2>
                    <p>Begin your journey towards academic excellence. Apply now for undergraduate and postgraduate programs.</p>
                </div>
                <div className="admissions-content text-center">
                    <p className="mb-4">Admission process is currently open for all major programs. Please submit your application early to secure your spot.</p>
                    <div className="flex justify-center flex-wrap" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                        <button className="btn btn-primary btn-lg">Apply Online</button>
                        <button className="btn btn-outline btn-lg">Download Brochure</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Admissions;
