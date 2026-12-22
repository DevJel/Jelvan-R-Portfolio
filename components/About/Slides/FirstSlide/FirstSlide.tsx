import React from 'react';
import * as Styled from '../AboutSlide.styles';
import SectionHeader from '../../../Typography/SectionHeader/SectionHeader';
import WithSparkles from '../../../WithSparkles/WithSparkles';

/**
 *@function FirstSlide
 *@returns {JSX.Element} - Rendered FirstSlide component
 */
const FirstSlide = (): JSX.Element => {
  return (
    <Styled.Container>
      <SectionHeader
        variant={'medium'}
        headerText={'Turning ideas'}
        margin={'0'}
        color={'#171717'}
      />
      <SectionHeader
        variant={'medium'}
        headerText={'into reality'}
        margin={'0'}
        color={'#171717'}
        withGradient
      />
      <Styled.Paragraph>
        <WithSparkles color={'#171717'}>
          Building digital products that connect people, process and technology.
        </WithSparkles>
      </Styled.Paragraph>
    </Styled.Container>
  );
};

export default FirstSlide;
