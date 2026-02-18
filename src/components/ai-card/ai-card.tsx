'use client';

import {
  Box,
  Chip,
  styled,
  Typography,
} from '@mui/material';
import { AppCard } from '../ui/card/app-card';
import { Icon } from '@iconify/react';
import { useRouter } from 'next/navigation';
type ModelType =
  | 'ML Model'
  | 'LLM API'
  | 'Agentic AI'
  | 'Development'
  | 'Not Deployed'
  | 'Staging'
  | string;
type ModelLabelProps = {
  modelType: ModelType;
};
const environmentStyles: Record<
  ModelType,
  { color: string; background: string }
> = {
  'ML Model': {
    color: '#6d28d9',
    background: '#b283fda9',
  },
  'LLM API': {
    color: '#1d4ed8',
    background: '#dbeafe',
  },
  'Agentic AI': {
    color: '#b45309',
    background: '#fef3c7',
  },
  Staging: {
    color: '#b45309',
    background: '#fef3c7',
  },
  Development: {
    color: '#334155',
    background: '#f1f5f9',
  },
  'Not Deployed': {
    color: '#be123c',
    background: '#fff1f2',
  },
};

export const AiCard = ({ data, url, dontShow }: any) => {
  const router = useRouter();
  const evaluationKeys = [
    'BiasLens',
    'Performance',
    'Explainability',
  ];
  const evaluatedCount = evaluationKeys.filter(
    (key) => data?.[key] === true,
  ).length;
  return (
    <AppCard
      onClick={() => router.push(url)}
      sx={{
        position: 'relative',
        cursor: 'pointer',
        '& .card-actions': {
          opacity: 0,
          pointerEvents: 'none',
          transition: 'opacity 0.2s ease',
        },
        '&:hover': {
          boxShadow: '0 3px 12px rgba(0,0,0,0.2)',
        },
        '&:hover .card-actions': {
          opacity: 1,
          pointerEvents: 'auto',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'self-start',
          justifyContent: 'space-between',
          mb: '16px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <AiIcon>
            <Icon
              icon={
                data.asset_type === 'ML Model'
                  ? 'iconoir:brain'
                  : data.asset_type === 'LLM API'
                    ? 'proicons:comment'
                    : data.asset_type === 'Agentic AI'
                      ? 'mdi:robot-outline'
                      : 'iconoir:brain'
              }
              width="24"
              height="24"
            />
          </AiIcon>
          <TitleBox>
            <Typography
              component="h3"
              textTransform="capitalize"
            >
              {data.asset_name}
            </Typography>
            <Typography component="span">
              {data.version}
            </Typography>
          </TitleBox>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <ModelLabel modelType={data.asset_type}>
            {data.asset_type}
          </ModelLabel>
          {evaluatedCount > 0 && (
            <Chip
              label={`${evaluatedCount} Evaluated`}
              size="small"
              color="success"
              icon={
                <Icon
                  icon="material-symbols-light:check"
                  width={16}
                  height={16}
                />
              }
              sx={{
                fontWeight: 500,
                padding: '14px 3px',
                borderRadius: '6px',
                background: '#d3ffeb8a',
                color: '#00967d',
              }}
            />
          )}
          {/* <Box
            className="card-actions"
            onClick={(e) => e.stopPropagation()}
          >
            <ActionDropdown items={dropdownItems} />
          </Box> */}
        </Box>
      </Box>
      <UrlBox>
        <Typography
          component="h5"
          textTransform="capitalize"
        >
          Model Type: <span>{data.framework}</span>
        </Typography>
        {dontShow
          ? null
          : data.artifact_uri && (
              <Typography component="p">
                <Icon
                  icon="material-symbols-light:link"
                  width="24"
                  height="24"
                />
                <span>{data.artifact_uri}</span>
              </Typography>
            )}
      </UrlBox>
      <Footer>
        <FooterBox>
          <FooterDot modelType={data.lifecycle_state} />
          <ModelLabel modelType={data.lifecycle_state}>
            {data.lifecycle_state}
          </ModelLabel>
        </FooterBox>
        <Typography
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#94a3b8',
            fontSize: '12px',
          }}
        >
          {data.owner_team && (
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Icon icon="lucide:user" /> {data.owner_team}
            </span>
          )}
          {data.date && (
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Icon icon="lets-icons:time-light" />{' '}
              {data.date}
            </span>
          )}
        </Typography>
      </Footer>
    </AppCard>
  );
};

const AiIcon = styled(Box)({
  background: '#ff66c6',
  borderRadius: '.75rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  width: '3rem',
  height: '3rem',
});
const TitleBox = styled(Box)({
  '& h3': {
    color: '#0f172a',
    fontWeight: 500,
  },
  '& span': {
    color: '#64748b',
    fontSize: '12px',
  },
});
const FooterBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
});
const FooterDot = styled('span', {
  shouldForwardProp: (prop) => prop !== 'modelType',
})<{ modelType: ModelType }>(({ modelType }) => ({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  display: 'block',
  background: environmentStyles[modelType]?.color || '',
}));
export const ModelLabel = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'modelType',
})<ModelLabelProps>(({ modelType }) => {
  const stylesMap: Record<
    ModelType,
    { color: string; background: string }
  > = {
    'ML Model': {
      color: '#6d28d9',
      background: '#b283fda9',
    },
    'LLM API': {
      color: '#1d4ed8',
      background: '#dbeafe',
    },
    'Agentic AI': {
      color: '#b45309',
      background: '#fef3c7',
    },
    Staging: {
      color: '#b45309',
      background: '#fef3c7',
    },
    Development: {
      color: '#334155',
      background: '#f1f5f9',
    },
    'Not Deployed': {
      color: '#be123c',
      background: '#fff1f2',
    },
  };

  return {
    color: stylesMap[modelType]?.color,
    background: stylesMap[modelType]?.background,
    borderRadius: '6px',
    fontSize: '12px',
    padding: '4px 8px',
    fontWeight: 500,
    width: 'fit-content',
  };
});
const Footer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderTop: '1px solid #f1f5f9',
  paddingTop: '16px',
  marginTop: '16px',
  '& .footerBox': {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    '& span': {
      borderRadius: '50%',
      color: '#6d28d9',
      padding: '5px',
      display: 'block',
      width: '8px',
      background: '#b283fda9',
    },
  },
});
const UrlBox = styled(Box)({
  '& h5': {
    color: '#475569',
    fontSize: '14px',
    fontWeight: 400,
    '& span': {
      fontWeight: 600,
    },
  },
  '& p': {
    fontSize: '12px',
    letterSpacing: '2px',
    color: '#475569',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
});
