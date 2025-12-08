import React, { useState } from "react";
import {
  Container,
  Title,
  Subtitle,
  Form,
  Row,
  InputGroup,
  Label,
  Input,
  Select,
  PasswordWrapper,
  ShowBtn,
  SubmitBtn,
  RulesList
} from "./welcome-style";

export default function WelcomeComponent() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <Container>
      <Title>Welcome to</Title>
      <Subtitle>
        Aptitude Guru Hem <span style={{ color: "red" }}>LMS</span>
      </Subtitle>

      <Form>
        {/* First & Last Name */}
        <Row>
          <InputGroup>
            <Label>First Name</Label>
            <Input placeholder="Enter first name" />
          </InputGroup>

          <InputGroup>
            <Label>Last Name</Label>
            <Input placeholder="Enter last name" />
          </InputGroup>
        </Row>

        {/* College & Passout */}
        <Row>
          <InputGroup>
            <Label>Select College</Label>
            <Select>
              <option>AGH B2C</option>
            </Select>
          </InputGroup>

          <InputGroup>
            <Label>Select Passout Year</Label>
            <Select>
              <option>2024</option>
            </Select>
          </InputGroup>
        </Row>

        {/* Department & UG/PG */}
        <Row>
          <InputGroup>
            <Label>Department</Label>
            <Select>
              <option>CSE</option>
            </Select>
          </InputGroup>

          <InputGroup>
            <Label>Ug or Pg</Label>
            <Select>
              <option>UG</option>
            </Select>
          </InputGroup>
        </Row>

        {/* Email & Mobile */}
        <Row>
          <InputGroup>
            <Label>Email</Label>
            <Input placeholder="Enter email address" />
          </InputGroup>

          <InputGroup>
            <Label>Mobile</Label>
            <div style={{ display: "flex", gap: "10px" }}>
              <Select style={{ width: "35%" }}>
                <option>IND</option>
              </Select>
              <Input placeholder="Enter Mobile number" />
            </div>
          </InputGroup>
        </Row>

        {/* Passwords */}
        <Row>
          <InputGroup>
            <Label>Password</Label>
            <PasswordWrapper>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter the password"
              />
              <ShowBtn onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </ShowBtn>
            </PasswordWrapper>

            <RulesList>
              <li>minimum 8 character</li>
              <li>one special character</li>
              <li>one number</li>
              <li>one lowercase character</li>
              <li>one uppercase character</li>
            </RulesList>
          </InputGroup>

          <InputGroup>
            <Label>Confirm Password</Label>
            <PasswordWrapper>
              <Input
                type={showConfirm ? "text" : "password"}
                placeholder="Enter the confirm password"
              />
              <ShowBtn onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? "Hide" : "Show"}
              </ShowBtn>
            </PasswordWrapper>
          </InputGroup>
        </Row>

        <SubmitBtn>Submit</SubmitBtn>
      </Form>
    </Container>
  );
}
