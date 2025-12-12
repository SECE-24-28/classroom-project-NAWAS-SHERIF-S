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
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    college: 'AGH B2C',
    passoutYear: '2024',
    department: 'CSE',
    ugPg: 'UG',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const validatePassword = (password) => {
    const minLength = password.length >= 8;
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    return minLength && hasSpecial && hasNumber && hasLower && hasUpper;
  };

  const handleSubmit = () => {
    const { firstName, lastName, email, mobile, password, confirmPassword } = formData;
    
    // Check if all required fields are filled
    if (!firstName || !lastName || !email || !mobile || !password || !confirmPassword) {
      console.log('❌ Validation Failed: All fields are required');
      return;
    }

    // Validate password criteria
    if (!validatePassword(password)) {
      console.log('❌ Validation Failed: Password does not meet criteria');
      return;
    }

    // Check if passwords match
    if (password !== confirmPassword) {
      console.log('❌ Validation Failed: Passwords do not match');
      return;
    }

    // If all validations pass
    console.log('✅ Form Submitted Successfully!');
    console.log('Form Data:', formData);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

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
            <Input 
              placeholder="Enter first name" 
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
            />
          </InputGroup>

          <InputGroup>
            <Label>Last Name</Label>
            <Input 
              placeholder="Enter last name" 
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
            />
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
            <Input 
              placeholder="Enter email address" 
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
            />
          </InputGroup>

          <InputGroup>
            <Label>Mobile</Label>
            <div style={{ display: "flex", gap: "10px" }}>
              <Select style={{ width: "35%" }}>
                <option>IND</option>
              </Select>
              <Input 
                placeholder="Enter Mobile number" 
                value={formData.mobile}
                onChange={(e) => handleInputChange('mobile', e.target.value)}
              />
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
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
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
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              />
              <ShowBtn onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? "Hide" : "Show"}
              </ShowBtn>
            </PasswordWrapper>
          </InputGroup>
        </Row>

        <SubmitBtn onClick={handleSubmit}>Submit</SubmitBtn>
      </Form>
    </Container>
  );
}
