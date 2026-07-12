import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';

import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [submittedEmail, setSubmittedEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedEmail) {
            return;
        }

        setLoading(true);

        await new Promise((resolve) =>
            window.setTimeout(resolve, 500)
        );

        setSubmittedEmail(normalizedEmail);
        setLoading(false);
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--space-xl)',
                backgroundColor: 'var(--color-bg)',
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '440px',
                    padding: 'var(--space-2xl)',
                    border: 'var(--border)',
                    boxShadow: 'var(--shadow-offset)',
                    backgroundColor: 'var(--color-surface)',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        marginBottom: 'var(--space-md)',
                    }}
                >
                    <Mail size={34} />
                </div>

                <h1
                    style={{
                        textAlign: 'center',
                        fontSize: 'var(--text-2xl)',
                        fontWeight: 'var(--font-black)',
                    }}
                >
                    Forgot Password
                </h1>

                <p
                    style={{
                        marginTop: 'var(--space-sm)',
                        marginBottom: 'var(--space-lg)',
                        textAlign: 'center',
                        color: 'var(--color-text-secondary)',
                        lineHeight: 1.6,
                    }}
                >
                    Enter your registered email address. A reset link will be sent to
                    your inbox.
                </p>

                {submittedEmail ? (
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-md)',
                        }}
                    >
                        <Badge variant="success">
                            Reset instructions were sent to {submittedEmail}.
                        </Badge>

                        <p
                            style={{
                                color: 'var(--color-text-secondary)',
                                fontSize: 'var(--text-sm)',
                                lineHeight: 1.6,
                            }}
                        >
                            This is currently a frontend mock. The real email will be sent
                            after backend integration.
                        </p>

                        <Button
                            type="button"
                            variant="secondary"
                            fullWidth
                            onClick={() => {
                                setSubmittedEmail('');
                                setEmail('');
                            }}
                        >
                            Use Another Email
                        </Button>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-md)',
                        }}
                    >
                        <Input
                            label="Email"
                            name="email"
                            type="email"
                            value={email}
                            placeholder="name@example.com"
                            required
                            onChange={(event) => setEmail(event.target.value)}
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            disabled={loading}
                        >
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </Button>
                    </form>
                )}

                <Link
                    to="/login"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        marginTop: 'var(--space-lg)',
                        color: 'var(--color-accent)',
                        fontWeight: 'var(--font-bold)',
                    }}
                >
                    <ArrowLeft size={16} />
                    Back to Login
                </Link>
            </div>
        </div>
    );
}