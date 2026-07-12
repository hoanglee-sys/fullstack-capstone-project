import React, { useState } from 'react';

const Register = () => {
    return (
        <div className="register-container">
            <h1>Sign-up Page</h1>
            <form>
                <div>
                    <label>Username</label>
                    <input type="text" name="username" required />
                </div>
                <div>
                    <label>First Name</label>
                    <input type="text" name="firstname" required />
                </div>
                <div>
                    <label>Last Name</label>
                    <input type="text" name="lastname" required />
                </div>
                <div>
                    <label>Email</label>
                    <input type="email" name="email" required />
                </div>
                <div>
                    <label>Password</label>
                    <input type="password" name="password" required />
                </div>
                
                <button type="submit">Register button</button>
            </form>
        </div>
    );
};

export default Register;
