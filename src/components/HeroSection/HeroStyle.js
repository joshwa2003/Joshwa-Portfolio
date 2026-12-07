import styled from "styled-components";

export const HeroContainer = styled.div`
  background: ${({ theme }) => theme.card_light};
  display: flex;
  justify-content: center;
  position: relative;
  padding: 64px 30px 90px 30px;
  @media (max-width: 960px) {
    padding: 56px 16px 72px 16px;
  }
  @media (max-width: 640px) {
    padding: 32px 16px 56px 16px;
  }
  z-index: 1;

  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 95%, 0 100%);
`;

export const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: end;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  padding: 0 30px;
  top: 50%;
  left: 50%;
  -webkit-transform: translateX(-50%) translateY(-50%);
  transform: translateX(-50%) translateY(-50%);

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0 0px;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 960px) {
    flex-direction: column;
  }
`;
export const HeroLeftContainer = styled.div`
  flex: 1.15;
  order: 1;
  @media (max-width: 960px) {
    width: 100%;
    order: 2;
    margin-bottom: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

export const HeroRightContainer = styled.div`
  flex: 0.85;
  display: flex;
  order: 2;
  justify-content: center;
  align-items: center;
  gap: 12px;
  @media (max-width: 960px) {
    width: 100%;
    order: 1;
    justify-content: center;
    align-items: center;
    margin-bottom: 48px;
  }

  @media (max-width: 640px) {
    margin-bottom: 30px;
  }
`;

export const Img = styled.img`
  position: relative;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.primary};
  object-fit: cover;
  object-position: center top;
  transform: scaleX(-1);

  @media (max-width: 768px) {
    width: 400px;
    height: 400px;
  }

  @media (max-width: 640px) {
    width: 280px;
    height: 280px;
  }
`;

export const Title = styled.div`
  font-weight: 700;
  font-size: 50px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 68px;
  @media (max-width: 960px) {
    text-align: center;
  }

  @media (max-width: 640px) {
    font-size: 40px;
    line-height: 48px;
    margin-bottom: 8px;
  }
`;

export const TextLoop = styled.div`
  font-weight: 600;
  font-size: 28px;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 10px;
  row-gap: 4px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.4;
  margin: 8px 0 14px 0;
  @media (max-width: 960px) {
    justify-content: center;
    text-align: center;
  }
  @media (max-width: 640px) {
    font-size: 20px;
    margin-bottom: 14px;
  }
`;

export const RolePrefix = styled.span`
  white-space: nowrap;
`;

export const Span = styled.span`
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
`;

export const SubTitle = styled.div`
  font-size: 18px;
  line-height: 30px;
  margin-bottom: 22px;
  color: ${({ theme }) => theme.text_primary + 95};

  @media (max-width: 960px) {
    text-align: center;
  }

  @media (max-width: 640px) {
    font-size: 15px;
    line-height: 26px;
  }
`;

export const ResumeButton = styled.a`
    -webkit-appearance: button;
    -moz-appearance: button;
    appearance: button;
    text-decoration: none;
    width: 95%;
    max-width: 300px;
    text-align: center;
    padding: 16px 0;
    color:${({ theme }) => theme.white};
    border-radius: 20px;
    cursor: pointer;
    font-size: 20px;
    font-weight: 600;
    transition: all 0.2s ease-in-out !important;
    background: hsla(271, 100%, 50%, 1);
    background: linear-gradient(225deg, hsla(271, 100%, 50%, 1) 0%, hsla(294, 100%, 50%, 1) 100%);
    background: -moz-linear-gradient(225deg, hsla(271, 100%, 50%, 1) 0%, hsla(294, 100%, 50%, 1) 100%);
    background: -webkit-linear-gradient(225deg, hsla(271, 100%, 50%, 1) 0%, hsla(294, 100%, 50%, 1) 100%);
    box-shadow:  20px 20px 60px #1F2634,
    -20px -20px 60px #1F2634;
    &:hover {
        transform: scale(1.05);
    transition: all 0.4s ease-in-out;
    box-shadow:  20px 20px 60px #1F2634,
    filter: brightness(1);
    }    
    
    
    @media (max-width: 640px) {
        padding: 12px 0;
        font-size: 18px;
    } 

`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const SecondaryButton = styled.a`
  text-decoration: none;
  padding: 15px 24px;
  border-radius: 20px;
  font-size: 17px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  border: 1.5px solid ${({ theme }) => theme.primary};
  background: transparent;
  cursor: pointer;
  transition: all 0.25s ease-in-out;
  &:hover {
    background: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.white};
    transform: scale(1.04);
  }
  @media (max-width: 640px) {
    padding: 12px 18px;
    font-size: 15px;
  }
`;

export const TechStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 28px;
  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const TechTag = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.primary};
  background: rgba(133, 76, 230, 0.12);
  border: 1px solid rgba(133, 76, 230, 0.35);
  padding: 5px 12px;
  border-radius: 999px;
`;
