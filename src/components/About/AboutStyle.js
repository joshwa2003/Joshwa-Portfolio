import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 60px 20px 30px 20px;
`;

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 1100px;
  gap: 22px;
`;

export const Title = styled.div`
  font-size: 42px;
  text-align: center;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

export const Desc = styled.div`
  font-size: 18px;
  text-align: center;
  max-width: 650px;
  color: ${({ theme }) => theme.text_secondary};
  margin-top: -10px;
  @media (max-width: 768px) {
    font-size: 15px;
  }
`;

export const IntroCard = styled.div`
  width: 100%;
  background: linear-gradient(145deg, rgba(23, 23, 33, 0.95), rgba(25, 25, 38, 0.95));
  border: 1px solid rgba(133, 76, 230, 0.45);
  border-top: 3px solid ${({ theme }) => theme.primary};
  box-shadow: rgba(23, 92, 230, 0.14) 0px 8px 32px;
  border-radius: 18px;
  padding: 32px 36px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  @media (max-width: 768px) {
    padding: 22px 20px;
  }
`;

export const IntroText = styled.p`
  font-size: 16px;
  line-height: 1.75;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

export const HighlightRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
`;

export const HighlightPill = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: #d8b4fe;
  background: rgba(133, 76, 230, 0.14);
  border: 1px solid rgba(133, 76, 230, 0.35);
  padding: 6px 14px;
  border-radius: 999px;
`;

export const SubHeading = styled.h3`
  font-size: 28px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 18px 0 4px 0;
  text-align: center;
  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

export const Grid = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px;
`;

export const Card = styled.div`
  flex: 1 1 300px;
  max-width: 345px;
  min-height: 200px;
  background: linear-gradient(160deg, ${({ theme }) => theme.card}, #1c1d2b);
  border: 1px solid rgba(48, 110, 232, 0.38);
  box-shadow: rgba(23, 92, 230, 0.12) 0px 6px 24px;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  &:hover {
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.primary};
    box-shadow: rgba(133, 76, 230, 0.24) 0px 10px 30px;
  }
`;

export const IconBadge = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(133, 76, 230, 0.16);
  border: 1px solid rgba(133, 76, 230, 0.4);
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CardTitle = styled.h4`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

export const CardDesc = styled.p`
  font-size: 14px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;
