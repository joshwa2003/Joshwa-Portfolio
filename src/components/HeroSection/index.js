import React from 'react'
import HeroBgAnimation from '../HeroBgAnimation'
import {
    HeroContainer,
    HeroBg,
    HeroLeftContainer,
    Img,
    HeroRightContainer,
    HeroInnerContainer,
    TextLoop,
    RolePrefix,
    Title,
    Span,
    SubTitle,
    ResumeButton,
    ButtonGroup,
    SecondaryButton,
    TechStrip,
    TechTag,
} from './HeroStyle'
import Typewriter from 'typewriter-effect';
import { Bio } from '../../data/constants';
import { Zoom, Fade } from "react-awesome-reveal";

const HeroSection = () => {
    return (
        <div id="home">
            <HeroContainer>
                <HeroBg>
                    <HeroBgAnimation />
                </HeroBg>
                <HeroInnerContainer>
                    <HeroLeftContainer id="Left">
                        <Fade>
                            <Title>Hi, I am <br /> {Bio.name}</Title>
                        </Fade>
                        <Fade delay={200}>
                            <TextLoop>
                                <RolePrefix>I am a</RolePrefix>
                                <Span>
                                    <Typewriter
                                        options={{
                                            strings: Bio.roles,
                                            autoStart: true,
                                            loop: true,
                                        }}
                                    />
                                </Span>
                            </TextLoop>
                        </Fade>
                        <Fade delay={350}>
                            <SubTitle>{Bio.description}</SubTitle>
                        </Fade>
                        <Fade delay={450}>
                            <TechStrip>
                                {Bio.primaryTech.map((tech) => (
                                    <TechTag key={tech}>{tech}</TechTag>
                                ))}
                            </TechStrip>
                        </Fade>
                        <Fade delay={550}>
                            <ButtonGroup>
                                <ResumeButton href={Bio.resume} target="_blank" rel="noreferrer" style={{ width: 'auto', padding: '16px 28px' }}>
                                    Check Resume
                                </ResumeButton>
                                <SecondaryButton href="#projects">View Projects</SecondaryButton>
                                <SecondaryButton href="#contact">Contact Me</SecondaryButton>
                            </ButtonGroup>
                        </Fade>
                    </HeroLeftContainer>

                    <HeroRightContainer id="Right">
                        <Zoom triggerOnce>
                            <Img src="/joshwa_img.png" alt="Joshwa A." />
                        </Zoom>
                    </HeroRightContainer>
                </HeroInnerContainer>
            </HeroContainer>
        </div>
    )
}

export default HeroSection
