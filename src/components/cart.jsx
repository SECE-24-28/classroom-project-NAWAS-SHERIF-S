import React from "react";
import styled from "styled-components";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const Container = styled.div`
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) {
    position: relative;
  }
`;

const ImageContainer = styled.div`
  position: absolute;
  top: -7rem;
  z-index: 10;
  margin-left: auto;
  margin-right: auto;
`;

const ProfileImage = styled.img`
  aspect-ratio: 1 / 1;
  border-radius: 9999px;
  width: 140px;
  height: 140px;
  z-index: 25;
  border: 4px solid white;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
`;

const ImageBackground = styled.div`
  width: 140px;
  height: 140px;
  background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%);
  border-radius: 9999px;
  position: absolute;
  top: -6px;
  z-index: -10;
  left: 10px;
`;

const NameContainer = styled.div`
  text-align: center;
  margin-top: 1.75rem;
`;

const Name = styled.p`
  letter-spacing: 0.05em;
  font-weight: 700;
  font-size: 1.75rem;
  text-transform: capitalize;
  color: #1f2937;
`;

const Job = styled.p`
  color: #8b5cf6;
  text-transform: uppercase;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 1px;
`;

const QuoteIconContainer = styled.div`
  color: #a78bfa;
  margin-left: auto;
  margin-right: auto;
  margin-top: 1.25rem;
  font-size: 1.25rem;
  opacity: 0.7;
`;

const ReviewText = styled.div`
  text-align: center;
  margin-top: 1rem;
  color: #475569;
  font-size: 1.05rem;
  line-height: 1.8;
  font-weight: 400;
`;

const Card = (props) => {
  let review = props.review;
  return (
    <Container>
      <ImageContainer>
        <ProfileImage src={review.image} alt={review.name} />
        <ImageBackground />
      </ImageContainer>

      <NameContainer>
        <Name>{review.name}</Name>
        <Job>{review.job}</Job>
      </NameContainer>

      <QuoteIconContainer>
        <FaQuoteLeft />
      </QuoteIconContainer>

      <ReviewText>{review.text}</ReviewText>

      <QuoteIconContainer>
        <FaQuoteRight />
      </QuoteIconContainer>
    </Container>
  );
};

export default Card;
