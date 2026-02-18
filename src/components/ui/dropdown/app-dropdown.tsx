'use client';

import { Box, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { useEffect, useRef, useState } from 'react';

export type DropdownItem = {
  label: string;
  icon: string;
  onClick: () => void;
  danger?: boolean;
};

type ActionDropdownProps = {
  items: DropdownItem[];
};

export default function ActionDropdown({
  items,
}: ActionDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        ref.current &&
        !ref.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener(
      'mousedown',
      handleClickOutside,
    );
    return () =>
      document.removeEventListener(
        'mousedown',
        handleClickOutside,
      );
  }, []);

  return (
    <Box ref={ref} sx={{ position: 'relative' }}>
      {/* 3 dot trigger */}
      <Box
        onClick={() => setOpen((prev) => !prev)}
        sx={{
          cursor: 'pointer',
          color: '#64748b',
          '&:hover': { color: '#0f172a' },
        }}
      >
        <Icon icon="solar:menu-dots-bold" width="22" />
      </Box>

      {/* Dropdown */}
      {open && (
        <Box
          sx={{
            position: 'absolute',
            right: 0,
            top: '28px',
            minWidth: 180,
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
            zIndex: 10,
            py: 1,
          }}
        >
          {items.map((item, index) => (
            <Box
              key={index}
              onClick={() => {
                item.onClick();
                setOpen(false);
              }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: 2,
                py: 1,
                cursor: 'pointer',
                color: item.danger ? '#dc2626' : '#0f172a',

                '&:hover': {
                  background: '#f8fafc',
                },
              }}
            >
              <Icon icon={item.icon} width="18" />
              <Typography fontSize={14}>
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
