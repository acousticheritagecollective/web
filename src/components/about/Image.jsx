import React from 'react'
import { styled } from 'styled-components'
import { useLanguage } from '../../context/LanguageContext';
import { aboutSmallTexts } from '../../data/aboutData';
import { findElement } from '../../data/data';

const Wrapper = styled.div`
  width: 88.28vw;
  /*height:160vh;*/
  margin:auto;
  flex-direction:column;
  border-bottom:1px solid lightgray;
  padding-bottom:7rem;
  display:flex;
  margin-top:5rem;
  @media (max-width: 801px) {
    margin-top:1.8rem;
  }
  
  
`;

const Picture = styled.img`
width:100%;
object-fit:cover;

`
const ContentContainer = styled.div`
  text-align: start;
  color: black;
  white-space:pre-line;
 
@media (max-width: 801px) {
  max-width:100%;
 
  }
  
`;

const TextContent = styled.p`
  font-size:2.1875rem;
  line-height:2.5rem;
  text-align: start;
  color: black;
  width: 100%;
  font-weight: 275;
`;

const Image = () => {

  const { language } = useLanguage();
  const smallText = findElement(aboutSmallTexts,1)

  return (
    <Wrapper>
      <Picture loading="lazy" src="/img/about/img1.webp" />
      <ContentContainer>
        <TextContent
        >{smallText.text[language]}
        </TextContent>
      </ContentContainer>
    </Wrapper>

  )
}

export default Image
