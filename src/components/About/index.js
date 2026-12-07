import React from 'react';
import { Fade } from 'react-awesome-reveal';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import { aboutData } from '../../data/constants';
import {
  Container,
  Wrapper,
  Title,
  Desc,
  IntroCard,
  IntroText,
  HighlightRow,
  HighlightPill,
  SubHeading,
  Grid,
  Card,
  IconBadge,
  CardTitle,
  CardDesc,
} from './AboutStyle';

const cardIcons = [
  <CodeRoundedIcon fontSize="medium" />,
  <LayersRoundedIcon fontSize="medium" />,
  <SecurityRoundedIcon fontSize="medium" />,
  <ShieldRoundedIcon fontSize="medium" />,
  <StorageRoundedIcon fontSize="medium" />,
];

const highlights = [
  'Cross-Platform EDR (macOS · Linux · Windows)',
  'Real-Time SOC Dashboards',
  'Full-Stack MERN & Python',
  'Docker · Kubernetes · Nginx',
];

const About = () => {
  return (
    <Container id="about">
      <Wrapper>
        <Fade triggerOnce>
          <Title>About Me</Title>
        </Fade>
        <Fade triggerOnce delay={60}>
          <Desc>
            Engineering reliable software products, cross-platform endpoint agents, and full-stack web platforms.
          </Desc>
        </Fade>
        <Fade triggerOnce delay={120} style={{ width: '100%' }}>
          <IntroCard>
            {aboutData.intro.map((paragraph, idx) => (
              <IntroText key={idx}>{paragraph}</IntroText>
            ))}
            <HighlightRow>
              {highlights.map((item) => (
                <HighlightPill key={item}>{item}</HighlightPill>
              ))}
            </HighlightRow>
          </IntroCard>
        </Fade>
        <Fade triggerOnce delay={150}>
          <SubHeading>What I Do</SubHeading>
        </Fade>
        <Grid>
          {aboutData.whatIDo.map((item, idx) => (
            <Card key={item.title}>
              <IconBadge>{cardIcons[idx % cardIcons.length]}</IconBadge>
              <CardTitle>{item.title}</CardTitle>
              <CardDesc>{item.desc}</CardDesc>
            </Card>
          ))}
        </Grid>
      </Wrapper>
    </Container>
  );
};

export default About;
