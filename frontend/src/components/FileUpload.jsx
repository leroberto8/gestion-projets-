/**
 * components/FileUpload.jsx — Zone de dépôt de fichier (drag & drop + input classique)
 */
import { useRef, useState } from 'react';

export default function FileUpload({ onFileSelected, accept }) {
  const inputRef = useRef(null);
  const [active, setActive] = useState(false);
  const [fileName, setFileName] = useState('');

  function handleFiles(files) {
    if (files && files[0]) {
      setFileName(files[0].name);
      onFileSelected(files[0]);
    }
  }

  return (
    <div
      className={`dropzone${active ? ' active' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setActive(true); }}
      onDragLeave={() => setActive(false)}
      onDrop={(e) => { e.preventDefault(); setActive(false); handleFiles(e.dataTransfer.files); }}
      onClick={() => inputRef.current.click()}
      style={{ cursor: 'pointer' }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div style={{ fontSize: '1.8rem' }}>📎</div>
      <p>{fileName || 'Glissez un fichier ici ou cliquez pour parcourir'}</p>
    </div>
  );
}
