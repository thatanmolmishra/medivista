import { useState } from 'react';
import { UploadCloud, FileText, FileImage, Tag, Search } from 'lucide-react';
import './MedicalVault.css';

const MedicalVault = () => {
  const [isDragging, setIsDragging] = useState(false);
  
  const documents = [
    { id: 1, name: 'Blood_Test_Report_Oct2025.pdf', type: 'pdf', tags: ['Lab Report', 'CBC'], date: 'Oct 12, 2025' },
    { id: 2, name: 'Dermatologist_Prescription.png', type: 'image', tags: ['Prescription', 'Skin'], date: 'Sep 28, 2025' },
    { id: 3, name: 'Chest_XRay_Front.jpg', type: 'image', tags: ['Scan', 'X-Ray'], date: 'Apr 05, 2025' },
  ];

  return (
    <div className="vault-page animate-fade-in">
      <div className="page-header flex-between">
        <div>
          <h1>Smart Medical Vault</h1>
          <p className="subtitle">Securely store and auto-categorize your health records.</p>
        </div>
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search records..." />
        </div>
      </div>

      <div 
        className={`upload-zone glass-panel ${isDragging ? 'dragging' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
      >
        <div className="upload-content">
          <div className="upload-icon-wrapper">
            <UploadCloud size={48} color="var(--primary-blue)" />
          </div>
          <h3>Drag and drop your reports here</h3>
          <p>or click to browse files</p>
          <button className="btn-primary mt-medium">Browse Files</button>
          <div className="ai-notice">
            <Tag size={14} />
            <span>AI will automatically read and categorize uploaded documents.</span>
          </div>
        </div>
      </div>

      <div className="documents-section">
        <h2 className="section-title">Recent Documents</h2>
        
        <div className="documents-grid">
          {documents.map(doc => (
            <div key={doc.id} className="document-card glass-panel">
              <div className="doc-icon">
                {doc.type === 'pdf' ? <FileText size={32} /> : <FileImage size={32} />}
              </div>
              <div className="doc-info">
                <h4>{doc.name}</h4>
                <p className="doc-date">{doc.date}</p>
                <div className="doc-tags">
                  {doc.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MedicalVault;
