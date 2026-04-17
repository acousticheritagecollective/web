import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';
import { introText } from '../../data/homeData';
import { buttonTexts } from '../../data/homeData';
import { Link } from 'react-router-dom';
import About from '../about/About';


const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  position:relative;
`;

const CarouselContainer = styled.div`
  height:100vh;
  overflow: hidden;
  position: relative;
  @media (max-width: 850px){
    width: 100%;
    height:auto;
    object-fit: scale-down;
     height:auto
  }
`;

const BackgroundVideo = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  @media (max-width: 850px){
    width: 100%;
    height: 60%;
    object-fit: scale-down;
  }
`;

const ContentContainer = styled.div`
  text-align: start; 
  color: black;
  background-color: white; 
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: start;
  width:88.28%;
  margin:auto;
  border-bottom:1px solid lightgray;
`;

const TextContent = styled.p`
  font-size: 3.4375rem;
  line-height: 3.4375rem;
  letter-spacing:-0.01em;
  white-space:pre-line;
  color: black;
 
  @media (max-width: 801px){
    font-size: 2.1875rem;
    font-style: normal;
    font-weight: 275;
    line-height: 2.5rem; /* 114.286% */
    letter-spacing: -0.02188rem;
    max-width: 95%;
    white-space:normal;
  }

  @media (min-width: 2500px){
    max-width: 65%;
  }
  
  
`;

const VideoText = styled.p`
  font-size: 5.625rem;
  line-height:5.625rem;
  color: white;
  position: absolute;
  white-space:pre-line;
  bottom: 9rem;
  left: 5.7rem;
  z-index: 15;
  letter-spacing:-0.01em;
  @media (max-width: 850px){
    font-size: 2rem;
    font-weight: 275;
    line-height: 2.1rem; 
    letter-spacing: -0.02188rem;
    bottom:0rem;
    left:3.2rem;
    width:75%;
    white-space:normal;
  }

&&:hover{
   animation: glitch ${getRandomDuration(2, 5)}s linear infinite;
}
 
  @keyframes glitch {
    2%, 64% {
      transform: translate(3px, 0) skew(0deg);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
    4%, 60% {
      transform: translate(-1px, 0) skew(0deg);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
    62% {
      transform: translate(0, 0) skew(5deg);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
  }

  &:before,
  &:after {
    content: attr(title);
    position: absolute;
    left: 0;
  }

  &:before {
    animation: glitchTop ${getRandomDuration(1, 3)}s linear infinite;
    clip-path: polygon(0 0, 100% 0, 100% 33%, 0 33%);
    -webkit-clip-path: polygon(0 0, 100% 0, 100% 33%, 0 33%);
  }

  @keyframes glitchTop {
    2%, 64% {
      transform: translate(5px, -2px);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
    4%, 60% {
      transform: translate(-2px, 2px);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
    62% {
      transform: translate(13px, -1px) skew(-13deg);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
  }

  &:after {
    animation: glitchBottom 1.5s linear infinite;
    clip-path: polygon(0 67%, 100% 67%, 100% 100%, 0 100%);
    -webkit-clip-path: polygon(0 67%, 100% 61%, 97% 100%, 0 100%);
  }

  @keyframes glitchBottom {
    2%, 64% {
      transform: translate(-5px, 0);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
    4%, 60% {
      transform: translate(-2px, 0);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
    62% {
      transform: translate(-22px, 5px) skew(21deg);
      animation-delay: ${getRandomDelay(0.1, 0.5)}s;
    }
  }


`;
function getRandomDelay(min, max) {
  return Math.random() * (max - min) + min;
}

function getRandomDuration(min, max) {
  return Math.random() * (max - min) + min;
}

const Intro = () => {
  const { language } = useLanguage();

  const videoHomeText = introText.find((item) => item.id === 1);
  const currentHomeText = introText.find((item) => item.id === 2);
  const buttonText = buttonTexts.find((item) => item.id === 1)

  return (
    <div>
      <MainContainer>
        <CarouselContainer>
          <VideoText className='thin-font'>
            {videoHomeText.text[language]}
          </VideoText>
          <BackgroundVideo autoPlay loop muted playsInline preload>
            <source
              src="/img/video.mp4"
              type="video/mp4"
            />
          </BackgroundVideo>
        </CarouselContainer>
        <ContentContainer>
          <TextContent className='thin-font'>
            {currentHomeText.text[language]}
          </TextContent>
          <Link to={`/about`} component={About}>
            <Button text={buttonText ? buttonText.text[language] : ""}></Button>
          </Link>
        </ContentContainer>
      </MainContainer>
    </div>
  );
};

export default Intro;
