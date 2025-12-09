import React from "react";
import styled from "styled-components";
import reviews from "./data";
import Testimonials from "./components/testimonials";

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  min-height: 100vh;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #f3e7ff 0%, #e9d5ff 50%, #ddd6fe 100%);
`;

const ContentWrapper = styled.div`
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.75rem;
  font-weight: 800;
  color: #1f2937;
  letter-spacing: -0.5px;
`;

const Divider = styled.div`
  background: linear-gradient(90deg, #a78bfa 0%, #8b5cf6 100%);
  height: 5px;
  width: 120px;
  margin-top: 0.5rem;
  margin-left: auto;
  margin-right: auto;
  border-radius: 10px;
`;

const App = () => {
  return (
    <AppContainer>
      <ContentWrapper>
        <Title>Our Testimonials</Title>
        <Divider />
        <Testimonials reviews={reviews} />
      </ContentWrapper>
    </AppContainer>
  );
};

export default App;
