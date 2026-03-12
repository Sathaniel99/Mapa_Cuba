import { RippleButton, RippleButtonRipples, type RippleButtonProps } from '@/components/animate-ui/components/buttons/ripple';
import type React from 'react';

interface RippleButtonMyProps {
    children: React.ReactNode;
    variant?: RippleButtonProps['variant'];
    size?: RippleButtonProps['size'];
    handled?: () => void
}

export default function RippleButtonMy({ variant, size, children, handled }: RippleButtonMyProps) {
    return (
        <RippleButton variant={variant} size={size} onClick={handled} className='dark'>
            {children}
            <RippleButtonRipples />
        </RippleButton>
    );
}