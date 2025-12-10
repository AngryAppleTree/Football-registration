import React, { useState } from 'react';
import type { Parent } from '../types';

interface ParentFormProps {
    initialData: Partial<Parent>;
    onSubmit: (data: Partial<Parent>) => void;
    onBack: () => void;
}

export const ParentForm: React.FC<ParentFormProps> = ({ initialData, onSubmit, onBack }) => {
    const [formData, setFormData] = useState<Partial<Parent>>(initialData);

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
            <h2>Parent or guardian details</h2>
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
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone || ''}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="relationship">What is your relationship to the player?</label>
                    <select
                        id="relationship"
                        name="relationship"
                        value={formData.relationship || ''}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Relationship</option>
                        <option value="Parent">Parent</option>
                        <option value="Guardian">Guardian</option>
                        <option value="Other">Other, please specify</option>
                    </select>
                </div>

                {formData.relationship === 'Other' && (
                    <div className="form-group">
                        <label htmlFor="otherRelationship">Please specify relationship</label>
                        <input
                            type="text"
                            id="otherRelationship"
                            name="otherRelationship"
                            value={formData.otherRelationship || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>
                )}

                <div className="cta-group" style={{ marginTop: '2rem' }}>
                    <button type="button" className="btn-secondary" onClick={onBack}>Back</button>
                    <button type="submit" className="btn-primary">Complete Registration</button>
                </div>
            </form>
        </div>
    );
};

