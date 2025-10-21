import React from "react";
import { Container, Title, Description } from "./styles";

type Props = {
  title: string;
  description: string;
}

export function CardItem({ title, description }: Props) {
  return (
    <Container>
      <Title>{title}</Title>
      <Description>{description}</Description>
    </Container>
  );
}
