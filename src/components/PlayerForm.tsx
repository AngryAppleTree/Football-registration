import React, { useState } from 'react';
import type { Player } from '../types';

interface PlayerFormProps {
    initialData: Partial<Player>;
    onSubmit: (data: Partial<Player>) => void;
}

export const PlayerForm: React.FC<PlayerFormProps> = ({ initialData, onSubmit }) => {
    const [formData, setFormData] = useState<Partial<Player>>(initialData);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="form-container">
            <h2>Player Details</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="dateOfBirth">Date of Birth</label>
                    <input
                        type="date"
                        id="dateOfBirth"
                        name="dateOfBirth"
                        value={formData.dateOfBirth || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="schoolYear">What year is your child in?</label>
                    <select
                        id="schoolYear"
                        name="schoolYear"
                        value={formData.schoolYear || ''}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Year</option>
                        <option value="P1">P1</option>
                        <option value="P2">P2</option>
                        <option value="P3">P3</option>
                        <option value="P4">P4</option>
                        <option value="P5">P5</option>
                        <option value="P6">P6</option>
                        <option value="P7">P7</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="stripSize">Strip Size</label>
                    <select
                        id="stripSize"
                        name="stripSize"
                        value={formData.stripSize || ''}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Size</option>
                        <option value="6-8">6-8</option>
                        <option value="8-10">8-10</option>
                        <option value="10-12">10-12</option>
                        <option value="12-14">12-14</option>
                    </select>
                </div>

                <button type="submit" className="btn-primary">Next: Parent Details</button>
            </form>
        </div>
    );
};
