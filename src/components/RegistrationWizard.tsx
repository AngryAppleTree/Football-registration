import React, { useState } from 'react';
import { PlayerForm } from './PlayerForm';
import { ParentForm } from './ParentForm';
import type { Player, Parent, Registration, Season } from '../types';

// Mock current season
const CURRENT_SEASON: Season = {
    id: 'season-2025-fall',
    name: 'the 2025 / 2026 season',
    startDate: '2025-09-01',
    endDate: '2025-11-30',
    registrationDeadline: '2025-08-15',
    fee: 150
};

export const RegistrationWizard: React.FC = () => {
    const [step, setStep] = useState<number>(1);
    const [playerData, setPlayerData] = useState<Partial<Player>>({});
    const [parentData, setParentData] = useState<Partial<Parent>>({});
    const [isComplete, setIsComplete] = useState<boolean>(false);

    const handlePlayerSubmit = (data: Partial<Player>) => {
        setPlayerData(data);
        setStep(2);
    };

    const handleParentSubmit = (data: Partial<Parent>) => {
        setParentData(data);
        completeRegistration(playerData, data);
    };

    const completeRegistration = (player: Partial<Player>, parent: Partial<Parent>) => {
        // In a real app, this would send data to a backend
        const registration: Registration = {
            id: crypto.randomUUID(),
            playerId: crypto.randomUUID(), // Mock ID
            parentId: crypto.randomUUID(), // Mock ID
            seasonId: CURRENT_SEASON.id,
            paymentStatus: 'unpaid',
            registrationDate: new Date().toISOString(),
        };

        console.log('Registration Complete:', { player, parent, registration });
        setIsComplete(true);
    };

    if (isComplete) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <h2>Registration Successful!</h2>
                <p>Thank you for registering for {CURRENT_SEASON.name}.</p>
                <p>We have sent a confirmation email to {parentData.email}.</p>
                <button className="btn-primary" onClick={() => window.location.reload()}>Return Home</button>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            <header style={{ justifyContent: 'center', marginBottom: '2rem' }}>
                <div className="logo-text">Registration - Step {step} of 2</div>
            </header>

            {step === 1 && (
                <PlayerForm initialData={playerData} onSubmit={handlePlayerSubmit} />
            )}

            {step === 2 && (
                <ParentForm
                    initialData={parentData}
                    onSubmit={handleParentSubmit}
                    onBack={() => setStep(1)}
                />
            )}
        </div>
    );
};
