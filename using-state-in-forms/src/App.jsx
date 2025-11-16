
import React, { useState } from 'react'
import './App.css'

export default function App () {
        const [formData, setFormData] = useState({
        name: '',
        email: '',
        feedback: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    return (
        <div>
            <h1>Feedback Form</h1>

            <div>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name"/>
                </div>
                <div>
                    <label htmlFor="feedback">Email</label>
                    <input type="text" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email"/>
                </div>
                <div>
                    <label htmlFor="feedback">Feedback</label>
                    <input type="feedback" id="feedback" name="feedback" value={formData.feedback} onChange={handleChange} placeholder="Enter your feedback"/>
                </div>
            </div>
            <div>
                <h2>Preview</h2>

                {formData.name || formData.email || formData.feedback ? (
                    <div>
                        {formData.name && (
                            <div>
                                Name:
                                <p>{formData.name}</p>
                            </div>
                        )}
                        
                        {formData.email && (
                            <div>
                                email:
                                <p>{formData.email}</p>
                            </div>
                        )}

                        {formData.feedback && (
                            <div>
                                feedback:
                                <p>{formData.feedback}</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <p>Start typing</p>
                )}
            </div>
        </div>
    );

}