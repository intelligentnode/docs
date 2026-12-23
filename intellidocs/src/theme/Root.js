import React from 'react';
// The NeatFlick side popup is turned off (stopped on 2026-12-23). To bring it back on every page,
// uncomment this import and the <NeatflickPopup /> line below.
// import NeatflickPopup from '@site/src/components/NeatflickPopup';

// Wraps every page of the site.
export default function Root({children}) {
  return (
    <>
      {children}
      {/* <NeatflickPopup /> */}
    </>
  );
}
