import { useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

const photos = [
  {
    file: 'jklu-campus-group.png',
    width: 775,
    height: 500,
    alt: 'A group of students posing at a lit-up campus entrance',
    caption: 'At the JKLU campus entrance',
  },
  {
    file: 'jklu-stage.png',
    width: 562,
    height: 312,
    alt: 'Student performers with microphones on a flower-lined stage at JKLU',
    caption: 'On stage at JKLU',
  },
];

export default function CampusPhotos() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);
  const baseUrl = import.meta.env.BASE_URL;

  function openPhoto(photo) {
    setSelected(photo);
    dialog.current.showModal();
  }

  return (
    <div className="folio-campus-photos">
      {photos.map((photo) => (
        <figure className="folio-campus-photo" key={photo.file}>
          <button type="button" className="folio-campus-photo__open" aria-haspopup="dialog" aria-label={'View larger photo. ' + photo.caption} onClick={() => openPhoto(photo)}>
            <img src={baseUrl + photo.file} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
            <span className="folio-campus-photo__expand" aria-hidden="true"><Maximize2 size={15} /></span>
          </button>
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
      <dialog className="folio-campus-dialog" ref={dialog} aria-label="Campus photo" onClose={() => setSelected(null)}>
        <form method="dialog" className="folio-campus-dialog__header">
          <button type="submit" className="folio-icon-button" aria-label="Close photo"><X size={21} aria-hidden="true" /></button>
        </form>
        {selected && (
          <figure className="folio-campus-photo">
            <img src={baseUrl + selected.file} alt={selected.alt} width={selected.width} height={selected.height} />
            <figcaption>{selected.caption}</figcaption>
          </figure>
        )}
      </dialog>
    </div>
  );
}
