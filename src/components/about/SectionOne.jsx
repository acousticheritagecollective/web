import React, { useEffect, useRef, useState } from 'react';
import { styled } from 'styled-components';
import { HeadingAbout } from './HeadingAbout';
import { useLanguage } from '../../context/LanguageContext';
import { headingsAbout, aboutTexts, aboutSmallTexts } from '../../data/aboutData';

const Wrapper = styled.div`
  width: 88.28vw;
  /*height: 100vh;*/
  margin: auto;
  flex-direction: column;
  padding-bottom:9.375rem;
  border-bottom: 1px solid lightgray;
  display: flex;
  
`;

const Container = styled.div`
  display: flex;
  flex-direction: row;
  @media (max-width: 801px) {
    flex-direction: column;
    height:60vh;
  }
`;

const FlexLeft = styled.div`
  flex: 50%;
  display: flex;
  align-self: stretch;
  align-items: start;
  margin-top:4.688rem;
  white-space:pre-wrap;
  @media (max-width: 801px) {
    flex: 100%;
  }
`;

const FlexRight = styled.div`
  flex: 50%;
  margin-top:4.688rem;
  display: flex;
  align-self: stretch;
  font-size: 3.438rem;
  line-height:3.438rem;
  width: 50vw; 
  height: 60vh;
  overflow: hidden;
  margin-top:4.688rem;
  @media (max-width: 801px) {
    flex: 100%;
    width:100%;
    overflow: auto;
    margin-top:0px;
  }
`;

const TypingText = styled.p`
  font-size: inherit;
  color: black;
  white-space: wrap;
  font-size:3.438rem;
  line-height:3.438rem;
  margin-top:0px;
  @media (max-width: 801px) {
    color: #FF3A00;
    font-size: 2.1875rem;
    line-height: 2.1875rem; 
    margin-top: 0rem;
  }
`;

const TextContent = styled.div`
 font-size:2.188rem;
 line-height:2.5rem;
 white-space:pre-line;
 @media (max-width: 801px) {
   white-space:normal;
  }
`;

const Text = styled.div`
  width: 100%;
  @media (max-width: 801px) {
    width: 100%; 
  }
`;

const TextP = styled.p`
  @media (max-width: 801px) {
    margin-top:1rem;
  }
`;

const SectionOne = () => {
  const { language } = useLanguage();
  const smallText = aboutSmallTexts.find((text) => text.id === 3)
  const headingText = headingsAbout.find((item)=> item.id == 2)
  const writingText = aboutTexts.find((item)=> item.id == 2)
  const flexRightRef = useRef(null);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5,
    };

    const handleIntersection = (entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && !hasAnimated) {
        setIsTyping(true);
        setHasAnimated(true);
      }
    };

    const observer = new IntersectionObserver(handleIntersection, options);

    if (flexRightRef.current) {
      observer.observe(flexRightRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (isTyping) {
      const fullText = writingText.text[language];
      let index = 0;

      const intervalId = setInterval(() => {
        setDisplayText(fullText.substring(0, index + 1));
        index++;

        if (index === fullText.length) {
          clearInterval(intervalId);
        }
      }, 30);

      return () => clearInterval(intervalId);
    }
  }, [isTyping,language]);

  return (
    <Wrapper>
      <Container>
        <FlexLeft>
          <HeadingAbout props={headingText.text[language]}/>
        </FlexLeft>
        <FlexRight ref={flexRightRef}>
          <TypingText>{displayText}</TypingText>
        </FlexRight>
      </Container>
      <TextContent>
        <Text>
          <TextP>
            {smallText.text[language]}
        </TextP>
        </Text>
      </TextContent>
    </Wrapper>
  );
};

export default SectionOne;
