// page.jsx
import React from 'react';

import Zaboubalitthark from './components/Zaboubalitthark';
import Venue from './components/Venue';
import Awaits from './components/Awaits';
import Speakers from './components/Speakers';
import Sponsors from './components/Sponsors';

const Page = () => {
  return (
    <>
      <Zaboubalitthark />
      <Venue />
      <Awaits />
      <Speakers />
      <Sponsors />
    </>
  );
};

export default Page;
