import React from 'react';

function Preloader() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <img
        src="https://imgs.search.brave.com/60ROXRKyTxLV8d0ZkwVcGN8r58ybyyc3gwwkr_9Bj-Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2I5LzFl/LzExL2I5MWUxMTMx/Y2EyMGY2MzY5YWE2/OGQyMWNiM2E4OTYw/LmdpZg.gif"
        alt="loading"
        className="w-[35%] h-auto"
      />
    </div>
  );
}

export default Preloader;