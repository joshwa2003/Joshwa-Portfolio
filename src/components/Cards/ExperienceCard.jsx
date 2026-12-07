import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  width: 100%;
  box-sizing: border-box;
  border-radius: 16px;
  background: linear-gradient(155deg, rgba(23, 23, 33, 0.96), rgba(27, 28, 42, 0.96));
  border: 1px solid rgba(48, 110, 232, 0.35);
  border-left: 4px solid ${({ theme }) => theme.primary};
  box-shadow: rgba(23, 92, 230, 0.14) 0px 6px 26px;
  padding: 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.primary};
    box-shadow: rgba(133, 76, 230, 0.22) 0px 10px 32px;
  }
  @media only screen and (max-width: 768px) {
    padding: 18px;
    gap: 12px;
  }
`;

const Header = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
`;

const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const LogoBox = styled.div`
  width: 56px;
  height: 56px;
  min-width: 56px;
  border-radius: 12px;
  background-color: #ffffff;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
  @media only screen and (max-width: 768px) {
    width: 46px;
    height: 46px;
    min-width: 46px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 6px;
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Role = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  @media only screen and (max-width: 768px) {
    font-size: 17px;
  }
`;

const Company = styled.div`
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  @media only screen and (max-width: 768px) {
    font-size: 13px;
  }
`;

const DateBadge = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: #d8b4fe;
  background: rgba(133, 76, 230, 0.16);
  border: 1px solid rgba(133, 76, 230, 0.35);
  padding: 6px 14px;
  border-radius: 999px;
  white-space: nowrap;
  @media only screen and (max-width: 768px) {
    font-size: 12px;
    padding: 4px 10px;
  }
`;

const BulletList = styled.ul`
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const BulletItem = styled.li`
  font-size: 15px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
  @media only screen and (max-width: 768px) {
    font-size: 13.5px;
  }
`;

const Description = styled.div`
  font-size: 15px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
  @media only screen and (max-width: 768px) {
    font-size: 13.5px;
  }
`;

const SkillsWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
`;

const SkillChip = styled.span`
  font-size: 12.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary + 'cc'};
  background: rgba(48, 110, 232, 0.12);
  border: 1px solid rgba(48, 110, 232, 0.3);
  padding: 4px 12px;
  border-radius: 999px;
`;

const ExperienceCard = ({ experience }) => {
  return (
    <Card>
      <Header>
        <LeftGroup>
          <LogoBox>
            <Image src={experience.img} alt={experience.company} />
          </LogoBox>
          <Body>
            <Role>{experience.role}</Role>
            <Company>{experience.company}</Company>
          </Body>
        </LeftGroup>
        <DateBadge>{experience.date}</DateBadge>
      </Header>

      {experience.highlights ? (
        <BulletList>
          {experience.highlights.map((item, idx) => (
            <BulletItem key={idx}>{item}</BulletItem>
          ))}
        </BulletList>
      ) : (
        experience?.desc && <Description>{experience.desc}</Description>
      )}

      {experience?.skills && (
        <SkillsWrap>
          {experience.skills.map((skill, index) => (
            <SkillChip key={index}>{skill}</SkillChip>
          ))}
        </SkillsWrap>
      )}
    </Card>
  );
};

export default ExperienceCard;
