import React, { useState } from "react";
import styled from "styled-components";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Card from "./cart";
import Confetti from "react-confetti";

const Container = styled.div`
  width: 85vw;
  max-width: 800px;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 2.5rem;
  padding: 3rem 2.5rem;
  transition: all 0.4s ease;
  border-radius: 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(167, 139, 250, 0.1);

  &:hover {
    box-shadow: 0 20px 40px rgba(139, 92, 246, 0.15);
    transform: translateY(-5px);
  }
`;

const NavigationContainer = styled.div`
  display: flex;
  font-size: 1.5rem;
  margin-top: 2.5rem;
  gap: 1rem;
  margin-left: auto;
  margin-right: auto;
`;

const NavButton = styled.button`
  cursor: pointer;
  background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%);
  border: none;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);

  &:hover {
    background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const SurpriseButtonContainer = styled.div`
  margin-top: 1.5rem;
`;

const SurpriseButton = styled.button`
  background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%);
  transition: all 0.3s ease;
  cursor: pointer;
  padding: 0.75rem 3rem;
  border-radius: 2rem;
  font-weight: 700;
  color: white;
  font-size: 1.125rem;
  border: none;
  box-shadow: 0 8px 20px rgba(139, 92, 246, 0.3);
  letter-spacing: 0.5px;

  &:hover {
    background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
    transform: translateY(-2px);
    box-shadow: 0 12px 25px rgba(139, 92, 246, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Testimonials = (props) => {
  let reviews = props.reviews;
  const [index, setIndex] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  function leftShiftHandler() {
    setIndex(index === 0 ? reviews.length - 1 : index - 1);
  }

  function rightShiftHandler() {
    setIndex((index + 1) % reviews.length);
  }

  function surpriseHandler() {
    const randomIndex = Math.floor(Math.random() * reviews.length);
    setIndex(randomIndex);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  }

  return (
    <>
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}
      <Container>
      <Card review={reviews[index]} />

      <NavigationContainer>
        <NavButton onClick={leftShiftHandler}>
          <FiChevronLeft />
        </NavButton>
        <NavButton onClick={rightShiftHandler}>
          <FiChevronRight />
        </NavButton>
      </NavigationContainer>

      <SurpriseButtonContainer>
        <SurpriseButton onClick={surpriseHandler}>Surprise Me</SurpriseButton>
      </SurpriseButtonContainer>
    </Container>
    </>
  );
};

export default Testimonials;
