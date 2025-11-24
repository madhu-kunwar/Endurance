import { Container, Box } from '@mantine/core';
import Header from '../components/header/Header';
import ClaimHeader from '../components/claimheader/ClaimHeader';
import ClaimTab from '../components/ClaimTab/ClaimTab';
import { useState } from 'react';
import SubmitPaymentDrawer from '../components/SubmitPayment/SubmitPaymentDrawer';
import Service from './Services';
import Totals from './Totals';

const Claims = () => {
  const [opened, setOpened] = useState(false);
  return (
    <Box style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* <Header /> */}
      <Container size="xl" py="xl">
        <ClaimHeader onOpenSubmit={() => setOpened(true)} />
        <Box mt="xl">
          <ClaimTab />
          <Service />
          <Totals />
        </Box>
      </Container>
      <SubmitPaymentDrawer opened={opened} onClose={() => setOpened(false)} claimId="2467802" />
    </Box>
  );
};

export default Claims;
