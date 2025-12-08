import styled from "styled-components";

export const Container = styled.div`
  width: 90%;
  max-width: 900px;
  margin: 40px auto;
  padding: 30px;
`;

export const Title = styled.h1`
  text-align: center;
  font-size: 32px;
  color: #0066ff;
  margin-bottom: 0;
`;

export const Subtitle = styled.h2`
  text-align: center;
  margin-top: 5px;
  font-size: 28px;
  font-weight: 600;
`;

export const Form = styled.div`
  background: #fff;
  padding: 25px;
  margin-top: 20px;
  border-radius: 10px;
  border: 1px solid #ddd;
`;

export const Row = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 18px;
  flex-wrap: nowrap;      /* FIX: prevent breaking lines */
`;

export const InputGroup = styled.div`
  flex: 1;                 /* equal width */
  min-width: 0;            /* FIX: prevents overflow pushing row */
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  font-size: 15px;
  margin-bottom: 6px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 11px 14px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 15px;
  box-sizing: border-box;  /* FIX alignment */
  outline: none;

  &:focus {
    border-color: #007bff;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 11px 14px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 15px;
  box-sizing: border-box; /* FIX alignment */
  outline: none;

  &:focus {
    border-color: #007bff;
  }
`;

export const PasswordWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const ShowBtn = styled.span`
  position: absolute;
  right: 12px;
  cursor: pointer;
  font-size: 14px;
  color: #555;
`;

export const RulesList = styled.ul`
  margin-top: 10px;
  padding-left: 20px;

  li {
    margin-bottom: 3px;
    font-size: 14px;
  }
`;

export const SubmitBtn = styled.button`
  background: #ff3b58;
  color: white;
  padding: 12px 30px;
  border-radius: 8px;
  border: none;
  margin-top: 20px;
  font-size: 17px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;
