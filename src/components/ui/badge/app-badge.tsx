import { Box, styled } from '@mui/material';
import { ReactNode } from 'react';

type BadgeVariant = 'default' | 'status';
type BadgeSize = 'sm' | 'md' | 'lg';

type AppBadgeProps = {
  children: ReactNode;
  color: string;
  bgColor: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
};

export default function AppBadge({
  children,
  color,
  bgColor,
  variant = 'default',
  size = 'md',
  icon,
}: AppBadgeProps) {
  return (
    <StyledBadge
      color={color}
      bgColor={bgColor}
      variant={variant}
      size={size}
    >
      {icon && <IconWrapper>{icon}</IconWrapper>}
      {children}
    </StyledBadge>
  );
}

const StyledBadge = styled(Box, {
  shouldForwardProp: (prop) =>
    prop !== 'color' &&
    prop !== 'bgColor' &&
    prop !== 'variant' &&
    prop !== 'size',
})<{
  color: string;
  bgColor: string;
  variant: BadgeVariant;
  size: BadgeSize;
}>(({ color, bgColor, variant, size }) => {
  // Size configurations
  const sizeConfig = {
    sm: {
      padding: '3px 10px',
      fontSize: '12px',
    },
    md: {
      padding: '4px 10px',
      fontSize: '13px',
    },
    lg: {
      padding: '6px 12px',
      fontSize: '13px',
    },
  };

  return {
    display: variant === 'status' ? 'flex' : 'inline-block',
    alignItems: variant === 'status' ? 'center' : undefined,
    gap: variant === 'status' ? '6px' : undefined,
    padding: sizeConfig[size].padding,
    borderRadius: variant === 'status' ? '6px' : '4px',
    fontSize: sizeConfig[size].fontSize,
    fontWeight: variant === 'status' ? 500 : 600,
    color: color,
    backgroundColor: bgColor,
    border: `1px solid ${color}`,
    flexShrink: 0,
  };
});

const IconWrapper = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});
