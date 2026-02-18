/* eslint-disable prettier/prettier */
import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const SideBarBox = styled(Box)({
  width: '100%',
  maxWidth: '16rem',
  background: '#fff',
  borderRight: '1px solid rgb(241, 245, 249)',
  position: 'fixed',
  height: '100%',
  left: 0,
});
export const LogoBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '20px',
  borderBottom: '1px solid rgb(241, 245, 249)',
  marginBottom: '28px',
  '& img': {
    width: '150px',
    height: '60px',
    objectFit: 'contain',
  },
});
export const NavBox = styled(Box)({
  padding: '20px',
});
export const ListItem = styled('li', {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ active }) => ({
  listStyle: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '13px',
  borderRadius: '10px',
  marginBottom: '6px',
  cursor: 'pointer',
  transition: 'all .3s linear',
  background: active ? '#8D52FC' : 'transparent',

  '& div': {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },

  '& span': {
    fontSize: '14px',
    fontWeight: active ? 600 : 400,
    color: active ? '#fff' : '#1e293b',
  },

  '& .arrow-num': {
    display: active ? 'block' : 'none',
    fontSize: '16px',
    color: '#fff',
  },
  '&:hover': {
    background: active ? '#7A3FF2' : '#f2f2f2',
    '& span, & svg': {
      color: active ? '#fff' : '#212121',
    },
  },
}));
export const ItemBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ active }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '25px',
  height: '25px',
  borderRadius: '6px',
  background: active ? '#ff66c6' : '#e2e2e263',
  fontSize: '14px',
  '& svg': {
    width: active ? '18px' : '15px',
    height: active ? '18px' : '15px',
    color: active ? '#fff' : '#1e293b',
  },
}));
export const ProfileBox = styled(Box)({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: 75,
  borderTop: '1px solid rgb(241, 245, 249)',
  display: 'flex',
  alignItems: 'center',
  padding: '20px',
  gap: 10,
  // '& div':{
  //   width:"40px",
  //   height:"40px",
  //   borderRadius:"50%",
  //   color:"#fff",
  //  // background:"#ff66c6",
  //    display: 'flex',
  // alignItems: 'center',
  // justifyContent:"center"
  // },
  '& p': {
    fontSize: '14px',
    color: '#1e293b',
  },
});
