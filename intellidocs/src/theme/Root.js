import React from 'react';
import NeatflickPopup from '@site/src/components/NeatflickPopup';

// Wraps every page of the site, so the NeatFlick side popup shows on the docs, articles and home page.
export default function Root({children}) {
  return (
    <>
      {children}
      <NeatflickPopup />
    </>
  );
}
