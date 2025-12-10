import React from 'react';

interface LearnMoreProps {
    onBack: () => void;
}

export const LearnMore: React.FC<LearnMoreProps> = ({ onBack }) => {
    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <header style={{ marginBottom: '2rem' }}>
                <div className="logo-text">Bruntsfield Primary School Football Club</div>
            </header>

            <main>
                <button onClick={onBack} className="btn-secondary" style={{ marginBottom: '2rem' }}>
                    &larr; Back to Home
                </button>

                <article className="content-page">
                    <h1>Information for Parents</h1>

                    <p className="lead">
                        We are delighted to invite your child to join the Bruntsfield Primary School Football Club!
                        This club offers a fantastic opportunity for students to develop their football skills,
                        enjoy team camaraderie, and represent the school.
                    </p>

                    <section style={{ marginTop: '3rem' }}>
                        <h2>Key Information</h2>

                        <h3>Who Can Join?</h3>
                        <p>The club is open to all interested pupils at Bruntsfield Primary School.</p>

                        <h3>Where and When We Practice</h3>
                        <ul style={{ listStyleType: 'disc', marginLeft: '1.5rem', marginBottom: '1.5rem' }}>
                            <li><strong>Location:</strong> Harrison Park.</li>
                            <li><strong>Time:</strong> Saturday mornings.</li>
                            <li><strong>Specific Slot:</strong> The exact time slot for each year group will be confirmed directly by the respective year group coaches. Please look out for communication from your child's coach.</li>
                        </ul>
                    </section>

                    <section style={{ marginTop: '3rem' }}>
                        <h2>💰 Financial Contribution (Optional)</h2>
                        <p>To help us run the club effectively, we ask for a small optional contribution from families.</p>

                        <ul style={{ listStyleType: 'disc', marginLeft: '1.5rem', marginBottom: '1.5rem' }}>
                            <li><strong>Amount:</strong> £25 per year.</li>
                            <li><strong>What it Covers:</strong> This money goes towards essential club equipment, including strips, goals, and footballs.</li>
                        </ul>

                        <div style={{ backgroundColor: '#f3f2f1', padding: '1.5rem', borderLeft: '4px solid #0065bd', marginTop: '1.5rem' }}>
                            <h4 style={{ marginTop: 0 }}>Important Note</h4>
                            <p style={{ marginBottom: 0 }}>
                                This contribution is entirely optional. We want to ensure that every child can participate,
                                regardless of their financial circumstances. If you are unable to contribute, your child
                                will still be welcomed and fully included in all club activities.
                            </p>
                        </div>
                    </section>

                    <section style={{ marginTop: '3rem' }}>
                        <h2>🏆 Matches and Fixtures</h2>
                        <p>Participation in matches allows the children to put their skills into practice and experience playing as part of a team.</p>

                        <ul style={{ listStyleType: 'disc', marginLeft: '1.5rem', marginBottom: '1.5rem' }}>
                            <li><strong>League Matches:</strong> The club participates in matches organised by Edinburgh Council with other local schools.</li>
                            <li><strong>Other Fixtures:</strong> Our dedicated coaches also arrange friendly fixtures with other schools to provide additional playing opportunities throughout the season.</li>
                        </ul>
                    </section>

                    <section style={{ marginTop: '3rem' }}>
                        <p>
                            We look forward to a fun and successful season! Please contact your child's year group coach
                            if you have any further questions once the initial sign-up information has been distributed.
                        </p>
                    </section>
                </article>
            </main>

            <footer>
                <p>&copy; 2025 Bruntsfield Primary School Football Club. All rights reserved.</p>
            </footer>
        </div>
    );
};
