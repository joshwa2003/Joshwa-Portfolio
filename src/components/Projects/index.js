import React from 'react'
import { useState } from 'react'
import { Container, Wrapper, Title, Desc, CardContainer, ToggleButtonGroup, ToggleButton, Divider } from './ProjectsStyle'
import ProjectCard from '../Cards/ProjectCards'
import { projects } from '../../data/constants'
import { Bounce, Zoom } from "react-awesome-reveal";

const Projects = ({openModal,setOpenModal}) => {
  const [toggle, setToggle] = useState('all');
  return (
    <Container id="projects">
      <Wrapper>
      <Bounce fraction={1} triggerOnce>
        <Title>Projects</Title>
        <Desc>
          I have worked on a wide range of projects. Here are some of my projects.
        </Desc>
        </Bounce>
                <Bounce fraction={1} triggerOnce>
        <ToggleButtonGroup >

          {toggle === 'all' ?
            <ToggleButton active value="all" onClick={() => setToggle('all')}>All</ToggleButton>
            :
            <ToggleButton value="all" onClick={() => setToggle('all')}>All</ToggleButton>
          }
          <Divider />
          {toggle === 'PRODUCT & SECURITY' ?
            <ToggleButton active value="PRODUCT & SECURITY" onClick={() => setToggle('PRODUCT & SECURITY')}>PRODUCT & SECURITY</ToggleButton>
            :
            <ToggleButton value="PRODUCT & SECURITY" onClick={() => setToggle('PRODUCT & SECURITY')}>PRODUCT & SECURITY</ToggleButton>
          }
          <Divider />
          {toggle === 'REAL TIME PROJECT' ?
            <ToggleButton active value="REAL TIME PROJECT" onClick={() => setToggle('REAL TIME PROJECT')}>REAL TIME PROJECTS</ToggleButton>
            :
            <ToggleButton value="REAL TIME PROJECT" onClick={() => setToggle('REAL TIME PROJECT')}>REAL TIME PROJECTS</ToggleButton>
          }
          <Divider />
          {toggle === 'INTERNSHIP' ?
            <ToggleButton active value="INTERNSHIP" onClick={() => setToggle('INTERNSHIP')}>INTERNSHIPS</ToggleButton>
            :
            <ToggleButton value="INTERNSHIP" onClick={() => setToggle('INTERNSHIP')}>INTERNSHIPS</ToggleButton>
          }
          {/* {toggle === 'machine learning' ?
            <ToggleButton active value="machine learning" onClick={() => setToggle('machine learning')}>MACHINE LEARNING</ToggleButton>
            :
            <ToggleButton value="machine learning" onClick={() => setToggle('machine learning')}>MACHINE LEARNING</ToggleButton>
          } */}

        </ToggleButtonGroup>
          </Bounce>
        <CardContainer>
        <Zoom triggerOnce>
          {toggle === 'all' && projects
            .map((project) => (
              <ProjectCard key={project.id} project={project} openModal={openModal} setOpenModal={setOpenModal}/>
            ))}
          {projects
            .filter((item) => item.category === toggle)
            .map((project) => (
              <ProjectCard key={project.id} project={project} openModal={openModal} setOpenModal={setOpenModal}/>
            ))}
            </Zoom>
        </CardContainer>
      </Wrapper>
    </Container>
  )
}

export default Projects