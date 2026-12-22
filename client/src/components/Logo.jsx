import { useState } from 'react';

/**
 * Logo Component (Task B & Task C)
 *
 * Original portfolio mark and wordmark.
 */
export default function Logo() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <span className="folio-logo">
      <span className="folio-logo__mark" aria-hidden="true">
        {imageFailed ? 'M' : <img src={import.meta.env.BASE_URL + 'logo.png'} alt="" width="36" height="36" onError={() => setImageFailed(true)} />}
      </span>
      <span className="folio-logo__wordmark">
        <strong>Madhav Garg</strong>
        <small>Portfolio</small>
      </span>
    </span>
  );
}
