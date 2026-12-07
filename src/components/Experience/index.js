import React from 'react';
import styled from 'styled-components';
import ExperienceCard from '../Cards/ExperienceCard';
import { experiences } from '../../data/constants';
import { Fade } from 'react-awesome-reveal';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 50px 20px 90px 20px;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1100px;
  gap: 14px;
`;

const Title = styled.div`
  font-size: 42px;
  text-align: center;
  font-weight: 600;
  margin-top: 10px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Desc = styled.div`
  font-size: 18px;
  text-align: center;
  max-width: 650px;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 20px;
  @media (max-width: 768px) {
    font-size: 15px;
  }
`;

const CardsWrapper = styled.div`
  width: 100%;
  max-width: 940px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Experience = () => {
  return (
    <Container id="experience">
      <Wrapper>
        <Fade triggerOnce>
          <Title>Experience</Title>
        </Fade>
        <Fade triggerOnce delay={60}>
          <Desc>
            My professional experience in software engineering, full-stack development, and cross-platform security systems.
          </Desc>
        </Fade>
        <CardsWrapper>
          {experiences.map((experience, idx) => (
            <Fade key={experience.id} triggerOnce delay={80 + idx * 80}>
              <ExperienceCard experience={experience} />
            </Fade>
          ))}
        </CardsWrapper>
      </Wrapper>
    </Container>
  );
};

export default Experience;
