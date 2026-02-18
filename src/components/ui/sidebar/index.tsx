'use client';

import useNavSlugs from '@/hooks/useNavSlugs';
import {
  ListItem,
  LogoBox,
  NavBox,
  SideBarBox,
  ItemBox,
  ProfileBox,
} from '@/styles/sidebar/sidebar-styles';
import { imagesUrls } from '@/utils/images';
import { Icon } from '@iconify/react';
import { Box, Typography } from '@mui/material';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import ProfileDropdown from './assets/profile-dropdown';
import { useSelector } from 'react-redux';

export default function Sidebar() {
  const { navRoutes } = useNavSlugs();
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useSelector((state: any) => state.auth);
  return (
    <SideBarBox>
      <Box sx={{ position: 'relative', height: '100%' }}>
        <LogoBox>
          <Image src={imagesUrls.navLogo} alt="Logo" />
        </LogoBox>
        <Typography
          component="h5"
          fontWeight={600}
          color="#acacacff"
          fontSize={12}
          paddingLeft="31px"
          letterSpacing={2}
        >
          Workflow
        </Typography>
        <NavBox>
          {navRoutes.map((item) => {
            const isActive =
              item.url === '/dashboard'
                ? pathname === item.url
                : pathname.startsWith(item.url);

            return (
              <ListItem
                key={item.id}
                active={isActive}
                onClick={() => router.push(item.url)}
              >
                <Box component="div">
                  <ItemBox active={isActive}>
                    {' '}
                    <Icon
                      icon={item.icon as string}
                      width="24"
                      height="24"
                    />
                  </ItemBox>
                  <Typography component="span">
                    {item.label}
                  </Typography>
                </Box>

                <Icon
                  icon="weui:arrow-outlined"
                  className="arrow-num"
                />
              </ListItem>
            );
          })}
        </NavBox>
        <ProfileBox>
          <ProfileDropdown userData={user} />
        </ProfileBox>
      </Box>
    </SideBarBox>
  );
}
