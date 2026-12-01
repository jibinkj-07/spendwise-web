import type { Metadata } from 'next';
import ResetPasswordForm from './ResetPasswordForm';

export const metadata: Metadata = {
    title: 'Reset your password',
    robots: { index: false, follow: false },
    referrer: 'no-referrer',
};

export default function Page() {
    return <ResetPasswordForm />;
}
