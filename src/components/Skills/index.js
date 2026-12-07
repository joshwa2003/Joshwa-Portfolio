import React from 'react';
import styled from 'styled-components';
import { skills } from '../../data/constants';
import { Bounce } from "react-awesome-reveal";
import {
  FaShieldAlt,
  FaTerminal,
  FaNetworkWired,
  FaLock,
  FaServer,
  FaEye,
  FaFileAlt,
  FaCode,
} from 'react-icons/fa';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 40px 20px;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1100px;
  gap: 12px;
`;

export const Title = styled.div`
  font-size: 42px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
  }
`;

export const Desc = styled.div`
  font-size: 18px;
  text-align: center;
  max-width: 650px;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    font-size: 15px;
  }
`;

const SkillsContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  margin-top: 30px;
  gap: 24px;
  align-items: stretch;
  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Skill = styled.div`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background: ${({ theme }) => theme.card};
  border: 0.1px solid rgba(133, 76, 230, 0.55);
  box-shadow: rgba(23, 92, 230, 0.15) 0px 4px 24px;
  border-radius: 16px;
  padding: 22px 28px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  @media (max-width: 500px) {
    padding: 18px 20px;
  }
`;

const SkillTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 18px;
  text-align: center;
`;

const SkillList = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
`;

const SkillItem = styled.div`
  font-size: 15px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary + 'cc'};
  border: 1px solid rgba(242, 243, 244, 0.22);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  @media (max-width: 768px) {
    font-size: 14px;
    padding: 8px 12px;
  }
`;

const SkillImage = styled.img`
  width: 22px;
  height: 22px;
  object-fit: contain;
  filter: ${({ $invert }) => ($invert ? 'brightness(0) invert(1)' : 'none')};
`;

const SkillIconWrap = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.primary};
  font-size: 18px;
`;

const fallbackIconMap = {
  edr: <FaShieldAlt />,
  soc: <FaEye />,
  siem: <FaServer />,
  process: <FaTerminal />,
  fim: <FaFileAlt />,
  rbac: <FaLock />,
  api: <FaNetworkWired />,
  websocket: <FaNetworkWired />,
  vscode: <FaCode />,
};

const Skills = () => {
  return (
    <Container id="skills">
      <Wrapper>
        <Bounce fraction={1} triggerOnce>
          <Title>Skills</Title>
          <Desc>
            Technologies, systems, and security capabilities I work with across full-stack and endpoint engineering.
          </Desc>
        </Bounce>
        <SkillsContainer>
          {skills.map((skill) => (
            <Skill key={skill.title}>
              <SkillTitle>{skill.title}</SkillTitle>
              <SkillList>
                {skill.skills.map((item) => (
                  <SkillItem key={item.name}>
                    {item.image ? (
                      <SkillImage
                        src={item.image}
                        alt={item.name}
                        $invert={item.invert}
                      />
                    ) : (
                      <SkillIconWrap>
                        {fallbackIconMap[item.iconKey] || <FaCode />}
                      </SkillIconWrap>
                    )}
                    {item.name}
                  </SkillItem>
                ))}
              </SkillList>
            </Skill>
          ))}
        </SkillsContainer>
      </Wrapper>
    </Container>
  );
};

export default Skills;
