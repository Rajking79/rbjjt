import React, { useState, useEffect } from 'react';
import {
  X,
  Database,
  Search,
  Download,
  Trash2,
  CheckCircle2,
  Clock,
  RefreshCw,
  Settings,
  Save,
  Check,
  Eye,
  ArrowLeft,
  Users,
  Calendar,
  Images,
  Video,
  Upload,
  PlusCircle,
  Radio,
  RotateCcw
} from 'lucide-react';
import { INITIAL_RECORDS, TRUST_INFO } from '../data/trustData';
import rbjjtLogoImg from '../assets/rbjjt-logo-hd.jpg';
import sarnathStupaImg from '../assets/sarnath-dhamekh-stupa.jpg';
import { OfficialDhammadhikariFormPDF } from './OfficialDhammadhikariFormPDF';
import {
  useLivePortalData,
  addLiveLeader,
  deleteLiveLeader,
  addLiveActivity,
  deleteLiveActivity,
  addLiveEvent,
  deleteLiveEvent,
  addLivePhoto,
  deleteLivePhoto,
  addLiveVideo,
  deleteLiveVideo,
  compressImageFile,
  saveMediaBlob,
  exportLivePortalJSON,
  resetAllLiveContent
} from '../utils/livePortalStore';

export function AdminRecordsModal({
  isOpen,
  onClose,
  onConfigSaved,
  initialTab = 'leaders'
}) {
  const liveData = useLivePortalData();

  const [activeTab, setActiveTab] = useState(initialTab);
  const [records, setRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [saveAlert, setSaveAlert] = useState('');
  const [errorAlert, setErrorAlert] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [viewingForm, setViewingForm] = useState(null);

  // 1. Dhammacharya Upload Form
  const [leaderForm, setLeaderForm] = useState({
    name: '',
    role: 'जिला धम्माचार्य (District Dhammacharya)',
    level: 'जनपद इकाई',
    area: '',
    focus: 'धम्म प्रचार व बौद्ध संस्कार',
    phone: '',
    photo: '',
    bio: ''
  });

  // 2. Activity / Event Upload Form
  const [activityForm, setActivityForm] = useState({
    kind: 'activity', // 'activity' | 'event'
    category: 'सेवा प्रकल्प',
    title: '',
    schedule: '',
    location: '',
    desc: '',
    image: ''
  });

  // 3. Photo & Video Gallery Upload Form
  const [mediaKind, setMediaKind] = useState('photo'); // 'photo' | 'video'
  const [photoForm, setPhotoForm] = useState({
    title: '',
    category: 'कार्यक्रम',
    desc: '',
    imageUrl: '',
    uploadedPreviews: []
  });
  const [videoForm, setVideoForm] = useState({
    title: '',
    speaker: 'राष्ट्रीय बौद्ध जन जागरण ट्रस्ट',
    duration: 'कार्यक्रम वीडियो',
    videoUrl: '',
    posterUrl: '',
    desc: '',
    selectedFile: null
  });

  // Live Customizable Config State
  const [customConfig, setCustomConfig] = useState({
    phone: TRUST_INFO.phone,
    whatsapp: TRUST_INFO.whatsapp,
    email: TRUST_INFO.email,
    accountNumber: TRUST_INFO.bankDetails.accountNumber,
    ifsc: TRUST_INFO.bankDetails.ifsc,
    upiId: TRUST_INFO.bankDetails.upiId,
    headquarters: TRUST_INFO.headquarters
  });

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const saved = localStorage.getItem('rbjjt_records');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRecords(parsed.length > 0 ? parsed : INITIAL_RECORDS);
      } catch (e) {
        setRecords(INITIAL_RECORDS);
      }
    } else {
      setRecords(INITIAL_RECORDS);
      localStorage.setItem('rbjjt_records', JSON.stringify(INITIAL_RECORDS));
    }

    const savedConfig = localStorage.getItem('rbjjt_custom_info');
    if (savedConfig) {
      try {
        setCustomConfig(JSON.parse(savedConfig));
      } catch (e) {}
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const flashSuccess = (msg) => {
    setErrorAlert('');
    setSaveAlert(msg);
    setTimeout(() => setSaveAlert(''), 4000);
  };

  const flashError = (msg) => {
    setSaveAlert('');
    setErrorAlert(msg);
    setTimeout(() => setErrorAlert(''), 4500);
  };

  // ---------- Image File Handlers ----------
  const handleSingleImageSelect = async (file, onSuccess) => {
    if (!file) return;
    setIsBusy(true);
    try {
      const compressed = await compressImageFile(file, 1000, 0.82);
      onSuccess(compressed);
    } catch (err) {
      flashError(err.message || 'फ़ोटो अपलोड नहीं हो सकी।');
    } finally {
      setIsBusy(false);
    }
  };

  const handleMultiPhotoSelect = async (fileList) => {
    if (!fileList || fileList.length === 0) return;
    setIsBusy(true);
    try {
      const files = Array.from(fileList).slice(0, 8);
      const results = await Promise.all(
        files.map(async (f) => ({
          name: f.name.replace(/\.[^/.]+$/, ''),
          dataUrl: await compressImageFile(f, 1100, 0.82)
        }))
      );
      setPhotoForm((prev) => ({
        ...prev,
        uploadedPreviews: [...prev.uploadedPreviews, ...results]
      }));
    } catch (err) {
      flashError(err.message || 'कुछ फ़ोटो अपलोड करने में समस्या आई।');
    } finally {
      setIsBusy(false);
    }
  };

  // ---------- 1. Submit Leader ----------
  const handlePublishLeader = (e) => {
    e.preventDefault();
    if (!leaderForm.name.trim() || !leaderForm.area.trim() || !leaderForm.phone.trim()) {
      flashError('कृपया नाम, जनपद/क्षेत्र और मोबाइल नंबर अवश्य भरें।');
      return;
    }
    try {
      addLiveLeader({
        name: leaderForm.name.trim(),
        role: leaderForm.role.trim() || 'धम्माचार्य',
        level: leaderForm.level.trim() || 'जनपद इकाई',
        area: leaderForm.area.trim(),
        focus: leaderForm.focus.trim(),
        phone: leaderForm.phone.trim(),
        photo: leaderForm.photo.trim() || rbjjtLogoImg,
        fallbackPhoto: rbjjtLogoImg,
        bio:
          leaderForm.bio.trim() ||
          `${leaderForm.area.trim()} क्षेत्र में धम्म प्रचार, बाल शिक्षा व सामाजिक संस्कार कार्यों का संचालन।`
      });
      setLeaderForm({
        name: '',
        role: 'जिला धम्माचार्य (District Dhammacharya)',
        level: 'जनपद इकाई',
        area: '',
        focus: 'धम्म प्रचार व बौद्ध संस्कार',
        phone: '',
        photo: '',
        bio: ''
      });
      flashSuccess('धम्माचार्य प्रोफ़ाइल तुरंत लाइव प्रकाशित हो गई है!');
    } catch (err) {
      flashError('ब्राउज़र स्टोरेज भर गया है; कृपया पुरानी कुछ फ़ोटो हटाएँ।');
    }
  };

  // Promote approved Dhammadhikari applicant directly onto public page
  const handlePublishApplicantAsLeader = (rec) => {
    addLiveLeader({
      name: rec.name,
      role: rec.details?.includes('पद:') ? rec.details.split('पद:')[1]?.split(',')[0]?.trim() : 'धम्माचार्य',
      level: 'जनपद इकाई',
      area: `${rec.district || ''}${rec.state ? `, ${rec.state}` : ''}`,
      focus: 'बौद्ध संस्कार व जन-जागरण',
      phone: rec.phone || TRUST_INFO.phone,
      photo: rec.photo || rbjjtLogoImg,
      fallbackPhoto: rbjjtLogoImg,
      bio: `${rec.district || 'क्षेत्रीय'} इकाई में सक्रिय धम्माचार्य व सेवा समन्वयक (पंजीकरण: ${rec.id})।`
    });
    flashSuccess(`${rec.name} जी को धम्माचार्य पेज पर लाइव प्रकाशित कर दिया गया!`);
  };

  // ---------- 2. Submit Activity / Event ----------
  const handlePublishActivity = (e) => {
    e.preventDefault();
    if (!activityForm.title.trim() || !activityForm.schedule.trim()) {
      flashError('कृपया शीर्षक और तिथि/समय अवश्य दर्ज करें।');
      return;
    }
    try {
      if (activityForm.kind === 'event') {
        addLiveEvent({
          title: activityForm.title.trim(),
          date: activityForm.schedule.trim(),
          location: activityForm.location.trim() || 'सारनाथ, वाराणसी',
          type: activityForm.category.trim() || 'धम्म कार्यक्रम',
          badge: 'लाइव अपडेट',
          desc: activityForm.desc.trim() || 'राष्ट्रीय बौद्ध जन जागरण ट्रस्ट द्वारा आयोजित विशेष कार्यक्रम।'
        });
        flashSuccess('नया आगामी कार्यक्रम तुरंत लाइव जोड़ दिया गया है!');
      } else {
        addLiveActivity({
          category: activityForm.category.trim() || 'सेवा प्रकल्प',
          schedule: activityForm.schedule.trim(),
          location: activityForm.location.trim() || 'सारनाथ व प्रांतीय इकाइयाँ',
          image: activityForm.image.trim() || sarnathStupaImg,
          title: activityForm.title.trim(),
          desc: activityForm.desc.trim() || 'ट्रस्ट द्वारा संचालित जन-कल्याणकारी सेवा गतिविधि।',
          ctaLabel: 'सहभागिता / पंजीकरण',
          ctaHref: '#forms'
        });
        flashSuccess('ट्रस्ट की नई गतिविधि तुरंत लाइव प्रकाशित हो गई है!');
      }
      setActivityForm({
        kind: activityForm.kind,
        category: 'सेवा प्रकल्प',
        title: '',
        schedule: '',
        location: '',
        desc: '',
        image: ''
      });
    } catch (err) {
      flashError('ब्राउज़र स्टोरेज सीमा पार हो गई है; कृपया छोटी छवि चुनें।');
    }
  };

  // ---------- 3. Submit Photo / Video ----------
  const handlePublishPhotos = (e) => {
    e.preventDefault();
    const filesToAdd = [...photoForm.uploadedPreviews];
    if (photoForm.imageUrl.trim()) {
      filesToAdd.unshift({
        name: photoForm.title.trim() || 'ट्रस्ट कार्यक्रम झलकी',
        dataUrl: photoForm.imageUrl.trim()
      });
    }

    if (filesToAdd.length === 0) {
      flashError('कृपया कम से कम एक फ़ोटो अपलोड करें या फ़ोटो लिंक डालें।');
      return;
    }

    try {
      filesToAdd.forEach((imgItem, idx) => {
        const computedTitle =
          filesToAdd.length === 1 && photoForm.title.trim()
            ? photoForm.title.trim()
            : photoForm.title.trim()
            ? `${photoForm.title.trim()} (${idx + 1})`
            : imgItem.name || 'ट्रस्ट कार्यक्रम फ़ोटो';

        addLivePhoto({
          title: computedTitle,
          category: photoForm.category.trim() || 'कार्यक्रम',
          image: imgItem.dataUrl,
          fallbackImage: sarnathStupaImg,
          desc:
            photoForm.desc.trim() ||
            `राष्ट्रीय बौद्ध जन जागरण ट्रस्ट — ${photoForm.category || 'कार्यक्रम'} गैलरी`
        });
      });

      setPhotoForm({
        title: '',
        category: 'कार्यक्रम',
        desc: '',
        imageUrl: '',
        uploadedPreviews: []
      });
      flashSuccess(`${filesToAdd.length} फ़ोटो तुरंत गैलरी में लाइव प्रकाशित हो गईं!`);
    } catch (err) {
      flashError('फ़ोटो सहेजने में त्रुटि: कृपया कम आकार या कम संख्या में फ़ोटो चुनें।');
    }
  };

  const handlePublishVideo = async (e) => {
    e.preventDefault();
    if (!videoForm.title.trim()) {
      flashError('कृपया वीडियो का शीर्षक अवश्य लिखें।');
      return;
    }
    if (!videoForm.selectedFile && !videoForm.videoUrl.trim()) {
      flashError('कृपया MP4/WebM वीडियो फ़ाइल चुनें या YouTube / MP4 लिंक डालें।');
      return;
    }

    setIsBusy(true);
    try {
      let mediaKey = null;
      if (videoForm.selectedFile) {
        mediaKey = `vid_blob_${Date.now()}`;
        await saveMediaBlob(mediaKey, videoForm.selectedFile);
      }

      addLiveVideo({
        title: videoForm.title.trim(),
        speaker: videoForm.speaker.trim() || 'राष्ट्रीय बौद्ध जन जागरण ट्रस्ट',
        duration: videoForm.duration.trim() || 'लाइव अपलोड',
        videoUrl: mediaKey ? '' : videoForm.videoUrl.trim(),
        mediaKey: mediaKey || undefined,
        poster: videoForm.posterUrl.trim() || sarnathStupaImg,
        desc: videoForm.desc.trim() || 'पैनल से अपलोड किया गया ट्रस्ट कार्यक्रम वीडियो।'
      });

      setVideoForm({
        title: '',
        speaker: 'राष्ट्रीय बौद्ध जन जागरण ट्रस्ट',
        duration: 'कार्यक्रम वीडियो',
        videoUrl: '',
        posterUrl: '',
        desc: '',
        selectedFile: null
      });
      flashSuccess('वीडियो तुरंत वीडियो गैलरी में लाइव जुड़ गया है!');
    } catch (err) {
      flashError('वीडियो अपलोड करने में समस्या आई। कृपया YouTube/MP4 लिंक या छोटी फ़ाइल उपयोग करें।');
    } finally {
      setIsBusy(false);
    }
  };

  // ---------- CRM Record Functions ----------
  const filteredRecords = records.filter((rec) => {
    const matchesSearch =
      rec.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.phone?.includes(searchTerm) ||
      rec.district?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.id?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || rec.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleExportCSV = () => {
    if (records.length === 0) return;
    const headers = ['ID', 'Form Type', 'Name', 'Phone', 'District', 'Date', 'Status', 'Details'];
    const rows = records.map((r) => [
      `"${r.id}"`,
      `"${r.typeName}"`,
      `"${r.name}"`,
      `"${r.phone}"`,
      `"${r.district}"`,
      `"${r.date}"`,
      `"${r.status}"`,
      `"${r.details || ''}"`
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `RBJJT_Records_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewOfficialDoc = (rec) => {
    const formPayload = rec.fullData || {
      regNo: rec.id,
      fullName: rec.name,
      fatherHusbandType: 'आदरणीय',
      fatherHusbandName: rec.fatherName || 'धर्मनिष्ठ उपासक',
      currentAddress: rec.address || `${rec.district}, ${rec.state}`,
      pincode: '221007',
      permanentAddress: rec.address || `${rec.district}, ${rec.state}`,
      block: 'सदर ब्लॉक',
      district: rec.district || 'वाराणसी',
      state: rec.state || 'उत्तर प्रदेश',
      mobile: rec.phone,
      dob: '15/08/1990',
      qualification: 'स्नातक (Graduate)',
      occupation: 'नौकरी',
      photoUrl: rec.photo || '',
      familyDetails: [
        { id: 1, name: '', age: '', education: '', maritalStatus: 'अविवाहित' },
        { id: 2, name: '', age: '', education: '', maritalStatus: 'अविवाहित' },
        { id: 3, name: '', age: '', education: '', maritalStatus: 'अविवाहित' },
        { id: 4, name: '', age: '', education: '', maritalStatus: 'अविवाहित' }
      ],
      siblings: '2 भाई',
      serviceYears: '2',
      serviceMonths: '4',
      serviceField: 'ग्राम धम्म प्रचार',
      proposedRole: rec.details?.includes('पद:') ? rec.details.split('पद:')[1]?.split(',')[0]?.trim() : 'ग्राम धम्माचार्य',
      donationAmount: '1000',
      dhammadhikariName: rec.name,
      idNumber: '1234 5678 9012',
      formDate: rec.date || new Date().toLocaleDateString('hi-IN'),
      pledgeAccepted: true
    };
    setViewingForm(formPayload);
  };

  const handleToggleStatus = (id) => {
    const updated = records.map((rec) => {
      if (rec.id === id) {
        const newStatus = rec.status.includes('स्वीकृत') ? 'प्रतीक्षारत (Pending)' : 'स्वीकृत (Approved)';
        return { ...rec, status: newStatus };
      }
      return rec;
    });
    setRecords(updated);
    localStorage.setItem('rbjjt_records', JSON.stringify(updated));
  };

  const handleDeleteRecord = (id) => {
    if (window.confirm('क्या आप इस रिकॉर्ड को हटाना चाहते हैं?')) {
      const updated = records.filter((r) => r.id !== id);
      setRecords(updated);
      localStorage.setItem('rbjjt_records', JSON.stringify(updated));
    }
  };

  const handleSaveCustomConfig = (e) => {
    e.preventDefault();
    localStorage.setItem('rbjjt_custom_info', JSON.stringify(customConfig));
    if (onConfigSaved) onConfigSaved(customConfig);
    flashSuccess('ट्रस्ट की संपर्क व बैंक सेटिंग्स सहेज ली गई हैं।');
  };

  const handleDownloadPortalBackup = () => {
    const blob = new Blob([exportLivePortalJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `RBJJT_Live_Portal_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content admin-portal-dialog"
        style={{ maxWidth: '1040px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <Radio size={20} color="#059669" />
            <div>
              <h3 className="modal-title" style={{ fontSize: '1.2rem' }}>
                प्रशासन एवं रियल-टाइम अपलोड पैनल (RBJJT Live Panel)
              </h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                यहाँ से अपलोड करते ही धम्माचार्य, गतिविधियाँ, फ़ोटो व वीडियो सीधे वेबसाइट पर लाइव दिखाई देते हैं
              </span>
            </div>
          </div>
          <button onClick={onClose} className="modal-close-btn" aria-label="बंद करें">
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-panel-tabs">
          <button
            type="button"
            onClick={() => setActiveTab('leaders')}
            className={`admin-tab-btn ${activeTab === 'leaders' ? 'is-active' : ''}`}
          >
            <Users size={15} />
            <span>धम्माचार्य अपलोड ({liveData.leaders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('activities')}
            className={`admin-tab-btn ${activeTab === 'activities' ? 'is-active' : ''}`}
          >
            <Calendar size={15} />
            <span>गतिविधि / कार्यक्रम ({liveData.activities.length + liveData.events.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('media')}
            className={`admin-tab-btn ${activeTab === 'media' ? 'is-active' : ''}`}
          >
            <Images size={15} />
            <span>फ़ोटो व वीडियो अपलोड ({liveData.photos.length + liveData.videos.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('records')}
            className={`admin-tab-btn ${activeTab === 'records' ? 'is-active' : ''}`}
          >
            <Database size={15} />
            <span>आवेदन रिकॉर्ड ({records.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('customizer')}
            className={`admin-tab-btn ${activeTab === 'customizer' ? 'is-active' : ''}`}
          >
            <Settings size={15} />
            <span>सेटिंग्स / बैकअप</span>
          </button>
        </div>

        <div className="modal-body">
          {saveAlert && (
            <div className="admin-alert admin-alert-success">
              <CheckCircle2 size={18} />
              <span>{saveAlert}</span>
            </div>
          )}

          {errorAlert && (
            <div className="admin-alert admin-alert-error">
              <X size={18} />
              <span>{errorAlert}</span>
            </div>
          )}

          {/* =====================================================
              TAB 1: DHAMMACHARYA REAL-TIME UPLOAD & MANAGEMENT
             ===================================================== */}
          {activeTab === 'leaders' && (
            <div className="admin-split-wrap">
              <form onSubmit={handlePublishLeader} className="admin-upload-box">
                <h4 className="admin-box-title">
                  <PlusCircle size={17} />
                  <span>नए धम्माचार्य / पदाधिकारी अपलोड करें</span>
                </h4>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label">पूरा नाम *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="जैसे: धम्माचार्य रमेश बौद्ध"
                      value={leaderForm.name}
                      onChange={(e) => setLeaderForm({ ...leaderForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">पद / दायित्व *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="जैसे: जिला धम्माचार्य / ब्लॉक उपासक"
                      value={leaderForm.role}
                      onChange={(e) => setLeaderForm({ ...leaderForm, role: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label className="form-label">इकाई स्तर</label>
                    <select
                      className="form-select"
                      value={leaderForm.level}
                      onChange={(e) => setLeaderForm({ ...leaderForm, level: e.target.value })}
                    >
                      <option value="केंद्रीय इकाई">केंद्रीय इकाई</option>
                      <option value="जनपद इकाई">जनपद इकाई</option>
                      <option value="ब्लॉक इकाई">ब्लॉक इकाई</option>
                      <option value="ग्राम इकाई">ग्राम इकाई</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">जनपद / कार्य क्षेत्र *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="जैसे: वाराणसी (उत्तर प्रदेश)"
                      value={leaderForm.area}
                      onChange={(e) => setLeaderForm({ ...leaderForm, area: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">मोबाइल / व्हाट्सएप *</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+91 98XXXXXXXX"
                      value={leaderForm.phone}
                      onChange={(e) => setLeaderForm({ ...leaderForm, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label">मुख्य सेवा प्रकल्प</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="जैसे: बाल संस्कार पाठशाला व विवाह संस्कार"
                      value={leaderForm.focus}
                      onChange={(e) => setLeaderForm({ ...leaderForm, focus: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">फ़ोटो चुनें (कंप्यूटर/फ़ोन से) या लिंक डालें</label>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', flexShrink: 0 }}>
                        <Upload size={14} />
                        <span>फ़ोटो चुनें</span>
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) =>
                            handleSingleImageSelect(e.target.files?.[0], (url) =>
                              setLeaderForm((p) => ({ ...p, photo: url }))
                            )
                          }
                        />
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="या फोटो URL पेस्ट करें"
                        value={leaderForm.photo.startsWith('data:') ? 'फ़ोटो चयनित ✓' : leaderForm.photo}
                        onChange={(e) => setLeaderForm({ ...leaderForm, photo: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">संक्षिप्त परिचय</label>
                  <textarea
                    className="form-textarea"
                    rows={2}
                    placeholder="धम्म प्रचार, संस्कार और समाज सेवा में योगदान का संक्षिप्त विवरण..."
                    value={leaderForm.bio}
                    onChange={(e) => setLeaderForm({ ...leaderForm, bio: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {leaderForm.photo ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <img src={leaderForm.photo} alt="Preview" className="admin-mini-thumb" />
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-success)' }}>फ़ोटो प्रीव्यू तैयार</span>
                    </div>
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      फ़ोटो न देने पर ट्रस्ट का लोगो स्वतः प्रदर्शित होगा
                    </span>
                  )}

                  <button type="submit" disabled={isBusy} className="btn btn-gold btn-sm">
                    <Upload size={15} />
                    <span>{isBusy ? 'प्रोसेसिंग...' : 'सीधे पेज पर प्रकाशित करें (Live)'}</span>
                  </button>
                </div>
              </form>

              {/* Current Live Leaders List */}
              <div className="admin-live-list-box">
                <h4>वर्तमान में लाइव प्रदर्शित धम्माचार्य ({liveData.leaders.length})</h4>
                <div className="admin-items-stack">
                  {liveData.leaders.map((l) => (
                    <div key={l.id} className="admin-live-item-row">
                      <img
                        src={l.photo}
                        alt={l.name}
                        className="admin-mini-thumb"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = rbjjtLogoImg;
                        }}
                      />
                      <div className="admin-live-item-info">
                        <strong>
                          {l.name}
                          {l.isCustom && <span className="admin-new-badge">लाइव अपलोड</span>}
                        </strong>
                        <span>{l.role} • {l.area} • {l.phone}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteLiveLeader(l.id)}
                        className="admin-del-btn"
                        title="पेज से हटाएँ"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =====================================================
              TAB 2: ACTIVITIES & EVENTS UPLOAD
             ===================================================== */}
          {activeTab === 'activities' && (
            <div className="admin-split-wrap">
              <form onSubmit={handlePublishActivity} className="admin-upload-box">
                <h4 className="admin-box-title">
                  <PlusCircle size={17} />
                  <span>ट्रस्ट की नई गतिविधि या आगामी कार्यक्रम जोड़ें</span>
                </h4>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label className="form-label">अनुभाग चुनें</label>
                    <select
                      className="form-select"
                      value={activityForm.kind}
                      onChange={(e) => setActivityForm({ ...activityForm, kind: e.target.value })}
                    >
                      <option value="activity">ट्रस्ट की गतिविधि (फोटो कार्ड)</option>
                      <option value="event">आगामी कार्यक्रम / महामहोत्सव</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">श्रेणी</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="जैसे: शिक्षा, दीक्षा, स्वास्थ्य शिविर"
                      value={activityForm.category}
                      onChange={(e) => setActivityForm({ ...activityForm, category: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">तिथि व समय *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="जैसे: 20 दिसम्बर • प्रातः 10:00"
                      value={activityForm.schedule}
                      onChange={(e) => setActivityForm({ ...activityForm, schedule: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label">गतिविधि / कार्यक्रम का शीर्षक *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="जैसे: सारनाथ में निःशुल्क पुस्तक व वस्त्र वितरण"
                      value={activityForm.title}
                      onChange={(e) => setActivityForm({ ...activityForm, title: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">स्थान (Venue)</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="जैसे: भदोही / सारनाथ केंद्र"
                      value={activityForm.location}
                      onChange={(e) => setActivityForm({ ...activityForm, location: e.target.value })}
                    />
                  </div>
                </div>

                {activityForm.kind === 'activity' && (
                  <div className="form-group">
                    <label className="form-label">कार्यक्रम फ़ोटो (डिवाइस से चुनें या URL पेस्ट करें)</label>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', flexShrink: 0 }}>
                        <Upload size={14} />
                        <span>फ़ोटो अपलोड</span>
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) =>
                            handleSingleImageSelect(e.target.files?.[0], (url) =>
                              setActivityForm((p) => ({ ...p, image: url }))
                            )
                          }
                        />
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="या इमेज URL पेस्ट करें"
                        value={activityForm.image.startsWith('data:') ? 'फ़ोटो चयनित ✓' : activityForm.image}
                        onChange={(e) => setActivityForm({ ...activityForm, image: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label">विवरण (Description)</label>
                  <textarea
                    className="form-textarea"
                    rows={2}
                    placeholder="कार्यक्रम व सेवा का संक्षिप्त विवरण लिखें..."
                    value={activityForm.desc}
                    onChange={(e) => setActivityForm({ ...activityForm, desc: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" disabled={isBusy} className="btn btn-gold btn-sm">
                    <Upload size={15} />
                    <span>सीधे लाइव प्रकाशित करें</span>
                  </button>
                </div>
              </form>

              <div className="admin-live-list-box">
                <h4>प्रदर्शित गतिविधियाँ ({liveData.activities.length}) व कार्यक्रम ({liveData.events.length})</h4>
                <div className="admin-items-stack">
                  {liveData.activities.map((act) => (
                    <div key={act.id} className="admin-live-item-row">
                      <img src={act.image} alt={act.title} className="admin-mini-thumb" />
                      <div className="admin-live-item-info">
                        <strong>
                          {act.title}
                          {act.isCustom && <span className="admin-new-badge">लाइव अपलोड</span>}
                        </strong>
                        <span>{act.category} • {act.schedule} • {act.location}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteLiveActivity(act.id)}
                        className="admin-del-btn"
                        title="हटाएँ"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                  {liveData.events.map((ev) => (
                    <div key={ev.id} className="admin-live-item-row">
                      <div className="admin-event-icon-mini">
                        <Calendar size={16} />
                      </div>
                      <div className="admin-live-item-info">
                        <strong>
                          {ev.title}
                          {ev.isCustom && <span className="admin-new-badge">नया कार्यक्रम</span>}
                        </strong>
                        <span>{ev.date} • {ev.location}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteLiveEvent(ev.id)}
                        className="admin-del-btn"
                        title="हटाएँ"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =====================================================
              TAB 3: PHOTO & VIDEO GALLERY REAL-TIME UPLOAD
             ===================================================== */}
          {activeTab === 'media' && (
            <div className="admin-split-wrap">
              <div className="admin-media-mode-switch">
                <button
                  type="button"
                  onClick={() => setMediaKind('photo')}
                  className={`btn btn-sm ${mediaKind === 'photo' ? 'btn-gold' : 'btn-outline'}`}
                >
                  <Images size={15} />
                  <span>फ़ोटो गैलरी अपलोड</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMediaKind('video')}
                  className={`btn btn-sm ${mediaKind === 'video' ? 'btn-gold' : 'btn-outline'}`}
                >
                  <Video size={15} />
                  <span>वीडियो गैलरी अपलोड</span>
                </button>
              </div>

              {mediaKind === 'photo' ? (
                <form onSubmit={handlePublishPhotos} className="admin-upload-box">
                  <h4 className="admin-box-title">
                    <Images size={17} />
                    <span>सीधे गैलरी में एक या अनेक फ़ोटो अपलोड करें</span>
                  </h4>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">फ़ोटो का शीर्षक</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="जैसे: भदोही धम्म सम्मेलन झलकियाँ"
                        value={photoForm.title}
                        onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">श्रेणी (Category)</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="जैसे: कार्यक्रम, सारनाथ, दीक्षा, शिक्षा, विवाह संस्कार"
                        value={photoForm.category}
                        onChange={(e) => setPhotoForm({ ...photoForm, category: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">फ़ोन/कंप्यूटर से फ़ोटो चुनें (एक साथ कई चुन सकते हैं)</label>
                      <label className="admin-drop-picker">
                        <Upload size={18} />
                        <span>यहाँ क्लिक करके JPG / PNG फ़ोटो चुनें</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          hidden
                          onChange={(e) => handleMultiPhotoSelect(e.target.files)}
                        />
                      </label>
                    </div>
                    <div className="form-group">
                      <label className="form-label">या सीधे फ़ोटो लिंक (Image URL) डालें</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="https://..."
                        value={photoForm.imageUrl}
                        onChange={(e) => setPhotoForm({ ...photoForm, imageUrl: e.target.value })}
                      />
                    </div>
                  </div>

                  {photoForm.uploadedPreviews.length > 0 && (
                    <div className="admin-previews-row">
                      {photoForm.uploadedPreviews.map((p, i) => (
                        <div key={i} className="admin-preview-pill">
                          <img src={p.dataUrl} alt={p.name} />
                          <button
                            type="button"
                            onClick={() =>
                              setPhotoForm((prev) => ({
                                ...prev,
                                uploadedPreviews: prev.uploadedPreviews.filter((_, idx) => idx !== i)
                              }))
                            }
                            aria-label="हटाएँ"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">विवरण / स्थान (Caption)</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="फ़ोटो का संक्षिप्त परिचय व स्थान..."
                      value={photoForm.desc}
                      onChange={(e) => setPhotoForm({ ...photoForm, desc: e.target.value })}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" disabled={isBusy} className="btn btn-gold btn-sm">
                      <Upload size={15} />
                      <span>{isBusy ? 'कम्प्रेस व लोड हो रहा है...' : 'गैलरी में तुरंत अपलोड करें'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handlePublishVideo} className="admin-upload-box">
                  <h4 className="admin-box-title">
                    <Video size={17} />
                    <span>वीडियो फ़ाइल या YouTube / MP4 लिंक अपलोड करें</span>
                  </h4>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">वीडियो शीर्षक *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="जैसे: सारनाथ धम्म दीक्षा समारोह 2026"
                        value={videoForm.title}
                        onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">वक्ता / आयोजक</label>
                      <input
                        type="text"
                        className="form-input"
                        value={videoForm.speaker}
                        onChange={(e) => setVideoForm({ ...videoForm, speaker: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">MP4 / WebM वीडियो फ़ाइल चुनें (डिवाइस से)</label>
                      <label className="admin-drop-picker">
                        <Upload size={18} />
                        <span>
                          {videoForm.selectedFile
                            ? `चयनित: ${videoForm.selectedFile.name}`
                            : 'वीडियो फ़ाइल चुनें (MP4/WebM)'}
                        </span>
                        <input
                          type="file"
                          accept="video/*"
                          hidden
                          onChange={(e) =>
                            setVideoForm({ ...videoForm, selectedFile: e.target.files?.[0] || null })
                          }
                        />
                      </label>
                    </div>
                    <div className="form-group">
                      <label className="form-label">अथवा YouTube / MP4 वीडियो लिंक डालें</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="https://youtube.com/watch?v=... या .mp4 लिंक"
                        value={videoForm.videoUrl}
                        onChange={(e) => setVideoForm({ ...videoForm, videoUrl: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">वीडियो विवरण</label>
                    <textarea
                      className="form-textarea"
                      rows={2}
                      placeholder="वीडियो के विषय में संक्षिप्त जानकारी..."
                      value={videoForm.desc}
                      onChange={(e) => setVideoForm({ ...videoForm, desc: e.target.value })}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" disabled={isBusy} className="btn btn-gold btn-sm">
                      <Upload size={15} />
                      <span>{isBusy ? 'सेव हो रहा है...' : 'वीडियो गैलरी में प्रकाशित करें'}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Live Media Gallery Items */}
              <div className="admin-live-list-box">
                <h4>
                  {mediaKind === 'photo'
                    ? `गैलरी में प्रदर्शित फ़ोटो (${liveData.photos.length})`
                    : `गैलरी में प्रदर्शित वीडियो (${liveData.videos.length})`}
                </h4>

                <div className="admin-items-stack">
                  {mediaKind === 'photo'
                    ? liveData.photos.map((p) => (
                        <div key={p.id} className="admin-live-item-row">
                          <img src={p.image} alt={p.title} className="admin-mini-thumb" />
                          <div className="admin-live-item-info">
                            <strong>
                              {p.title}
                              {p.isCustom && <span className="admin-new-badge">लाइव अपलोड</span>}
                            </strong>
                            <span>{p.category} • {p.desc}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteLivePhoto(p.id)}
                            className="admin-del-btn"
                            title="हटाएँ"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ))
                    : liveData.videos.map((v) => (
                        <div key={v.id} className="admin-live-item-row">
                          <div className="admin-event-icon-mini">
                            <Video size={16} />
                          </div>
                          <div className="admin-live-item-info">
                            <strong>
                              {v.title}
                              {v.isCustom && <span className="admin-new-badge">लाइव अपलोड</span>}
                            </strong>
                            <span>{v.speaker} • {v.mediaKey ? 'डिवाइस से अपलोड फ़ाइल' : v.videoUrl}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteLiveVideo(v.id)}
                            className="admin-del-btn"
                            title="हटाएँ"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ))}
                </div>
              </div>
            </div>
          )}

          {/* =====================================================
              TAB 4: APPLICATION FORM RECORDS & ONE-CLICK PUBLISH
             ===================================================== */}
          {activeTab === 'records' && (
            viewingForm ? (
              <div>
                <div style={{ marginBottom: '1rem' }} className="no-print">
                  <button onClick={() => setViewingForm(null)} className="btn btn-outline btn-sm">
                    <ArrowLeft size={16} />
                    <span>← वापस रिकॉर्ड्स सूची पर जाएँ</span>
                  </button>
                </div>
                <OfficialDhammadhikariFormPDF
                  data={viewingForm}
                  onEdit={() => setViewingForm(null)}
                  onNew={() => setViewingForm(null)}
                />
              </div>
            ) : (
              <>
                <div className="admin-records-bar">
                  <div style={{ position: 'relative', flexGrow: 1, minWidth: '220px' }}>
                    <Search size={16} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--color-text-muted)' }} />
                    <input
                      type="text"
                      placeholder="नाम, फोन, जिला या ID खोजें..."
                      className="form-input"
                      style={{ paddingLeft: '2.4rem', fontSize: '0.9rem' }}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  <select
                    className="form-select"
                    style={{ width: 'auto', minWidth: '160px', fontSize: '0.88rem' }}
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="all">सभी फॉर्म्स</option>
                    <option value="dhammadhikari">1. धम्माचार्य आवेदन</option>
                    <option value="matrimonial">2. विवाह बायोडाटा</option>
                    <option value="diksha">3. दीक्षा आवेदन</option>
                    <option value="marriageCert">4. विवाह प्रमाण-पत्र</option>
                    <option value="health">5. स्वास्थ्य शिविर</option>
                  </select>

                  <button onClick={handleExportCSV} className="btn btn-gold btn-sm">
                    <Download size={15} />
                    <span>CSV एक्सपोर्ट</span>
                  </button>
                </div>

                <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', maxHeight: '420px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', textAlign: 'left' }}>
                    <thead style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                      <tr style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
                        <th style={{ padding: '0.75rem 1rem' }}>ID व तिथि</th>
                        <th style={{ padding: '0.75rem 1rem' }}>प्रकार</th>
                        <th style={{ padding: '0.75rem 1rem' }}>आवेदक</th>
                        <th style={{ padding: '0.75rem 1rem' }}>जिला व फ़ोन</th>
                        <th style={{ padding: '0.75rem 1rem' }}>स्थिति / कार्यवाही</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRecords.length === 0 ? (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '2.25rem', color: 'var(--color-text-muted)' }}>
                            कोई रिकॉर्ड प्राप्त नहीं हुआ
                          </td>
                        </tr>
                      ) : (
                        filteredRecords.map((rec) => (
                          <tr key={rec.id} style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                            <td style={{ padding: '0.75rem 1rem' }}>
                              <strong style={{ fontFamily: 'monospace', color: 'var(--color-primary)' }}>{rec.id}</strong>
                              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{rec.date}</span>
                            </td>
                            <td style={{ padding: '0.75rem 1rem' }}>
                              <span className="admin-type-chip">{rec.typeName}</span>
                            </td>
                            <td style={{ padding: '0.75rem 1rem' }}>
                              <strong>{rec.name}</strong>
                              {rec.details && (
                                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                  {rec.details.slice(0, 40)}
                                </span>
                              )}
                            </td>
                            <td style={{ padding: '0.75rem 1rem' }}>
                              <div>{rec.phone}</div>
                              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{rec.district}</span>
                            </td>
                            <td style={{ padding: '0.75rem 1rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                                <button
                                  type="button"
                                  onClick={() => handleToggleStatus(rec.id)}
                                  className={`admin-status-btn ${rec.status.includes('स्वीकृत') || rec.status.includes('जारी') ? 'is-approved' : ''}`}
                                >
                                  {rec.status.includes('स्वीकृत') || rec.status.includes('जारी') ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                                  <span>{rec.status}</span>
                                </button>

                                {rec.type === 'dhammadhikari' && (
                                  <button
                                    type="button"
                                    onClick={() => handlePublishApplicantAsLeader(rec)}
                                    className="btn btn-gold btn-sm"
                                    style={{ padding: '3px 9px', fontSize: '0.73rem' }}
                                    title="धम्माचार्य पेज पर लाइव दिखाएँ"
                                  >
                                    पेज पर दिखाएँ
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => handleViewOfficialDoc(rec)}
                                  style={{ color: 'var(--color-primary)', padding: '4px', cursor: 'pointer', background: 'transparent', border: 'none' }}
                                  title="अधिकृत फॉर्म देखें"
                                >
                                  <Eye size={17} />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteRecord(rec.id)}
                                  style={{ color: 'var(--color-error)', padding: '4px', cursor: 'pointer', background: 'transparent', border: 'none' }}
                                  title="हटाएँ"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )
          )}

          {/* =====================================================
              TAB 5: TRUST SETTINGS & BACKUP
             ===================================================== */}
          {activeTab === 'customizer' && (
            <form onSubmit={handleSaveCustomConfig} style={{ padding: '0.5rem 0' }}>
              <div className="admin-info-note">
                <strong>लाइव स्टोरेज व बैकअप निर्देश:</strong> यहाँ से अपलोड किए गए सभी धम्माचार्य, गतिविधियाँ, फ़ोटो और वीडियो तुरंत इसी ब्राउज़र व खुले टैब्स में लाइव दिखते हैं। सुरक्षा के लिए आप नीचे से पूरा बैकअप डाउनलोड या डिफ़ॉल्ट पर रीसेट कर सकते हैं।
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">ट्रस्ट हेल्पलाइन फोन नंबर</label>
                  <input
                    type="text"
                    className="form-input"
                    value={customConfig.phone}
                    onChange={(e) => setCustomConfig({ ...customConfig, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">व्हाट्सएप नंबर</label>
                  <input
                    type="text"
                    className="form-input"
                    value={customConfig.whatsapp}
                    onChange={(e) => setCustomConfig({ ...customConfig, whatsapp: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">आधिकारिक ईमेल</label>
                  <input
                    type="email"
                    className="form-input"
                    value={customConfig.email}
                    onChange={(e) => setCustomConfig({ ...customConfig, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">UPI आईडी</label>
                  <input
                    type="text"
                    className="form-input"
                    value={customConfig.upiId}
                    onChange={(e) => setCustomConfig({ ...customConfig, upiId: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <button type="button" onClick={handleDownloadPortalBackup} className="btn btn-outline btn-sm">
                    <Download size={15} />
                    <span>अपलोड बैकअप डाउनलोड (JSON)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('क्या आप अपलोड किए गए सभी कस्टम बदलाव रीसेट कर डिफ़ॉल्ट स्थिति लाना चाहते हैं?')) {
                        resetAllLiveContent();
                        flashSuccess('लाइव कंटेंट डिफ़ॉल्ट स्थिति पर रीसेट कर दिया गया।');
                      }
                    }}
                    className="btn btn-outline btn-sm"
                  >
                    <RotateCcw size={15} />
                    <span>कंटेंट डिफ़ॉल्ट रीसेट</span>
                  </button>
                </div>

                <button type="submit" className="btn btn-gold btn-sm">
                  <Save size={15} />
                  <span>सेटिंग्स सहेजें</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
