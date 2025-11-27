import React from "react";
import Container from "~/components/Container";

type Props = {
  name?: string;
};

const Offers = ({ name }: Props) => (
  <Container>
    <h1 className="text-5xl font-bold mt-20 ">Exclusive Offers</h1>
    <p className="text-xl font-semibold text-gray-400 mt-5">
      Find the deals for your next adventure
    </p>
  </Container>
);

export default Offers;
