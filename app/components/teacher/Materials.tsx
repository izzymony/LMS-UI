'use client'
import React, { useState, useCallback } from 'react'
import {
  FileText,
  Video,
  File,
  Link as LinkIcon,
  Download,
  Eye,
  Search,
  BookOpen,
  Layers,
  Clock,
  Plus,
  Upload,
  Trash2,
  Edit,
  X,
  FolderOpen,
  Filter,
  MoreVertical,
  CheckCircle,
  Users
} from 'lucide-react'

interface Material {
  id: string;
  title: string;
  description: string;
  type: 'pdf' | 'video' | 'document' | 'link';
  subject: string;
  class: string;
  uploadDate: string;
  size?: string;
  downloads: number;
  views: number;
  url?: string;
}

const initialMaterials: Material[] = [
  {
    id: '1',
    title: 'Introduction to Trigonometry - Chapter 5',
    description: 'Complete notes covering sine, cosine, tangent and their applications in real-world problems.',
    type: 'pdf',
    subject: 'Mathematics',
    class: 'Grade 10-A',
    uploadDate: '2024-11-20',
    size: '2.4 MB',
    downloads: 45,
    views: 128
  },
  {
    id: '2',
    title: 'Quadratic Equations Video Lecture',
    description: 'Video explanation of solving quadratic equations using factoring, completing the square, and quadratic formula.',
    type: 'video',
    subject: 'Mathematics',
    class: 'Grade 10-A',
    uploadDate: '2024-11-18',
    size: '156 MB',
    downloads: 32,
    views: 89
  },
  {
    id: '3',
    title: 'Algebra Practice Problems Set 1',
    description: 'A collection of 50 practice problems covering linear equations, inequalities, and polynomials.',
    type: 'document',
    subject: 'Mathematics',
    class: 'Grade 10-A',
    uploadDate: '2024-11-17',
    size: '1.2 MB',
    downloads: 67,
    views: 156
  },
  {
    id: '4',
    title: 'Khan Academy - Calculus Fundamentals',
    description: 'External resource link to Khan Academy for additional calculus learning materials.',
    type: 'link',
    subject: 'Mathematics',
    class: 'Grade 11-B',
    uploadDate: '2024-11-15',
    downloads: 23,
    views: 78,
    url: 'https://www.khanacademy.org/math/calculus-1'
  },
  {
    id: '5',
    title: 'Geometry Formulas Reference Sheet',
    description: 'Quick reference sheet for all geometry formulas including area, perimeter, and volume.',
    type: 'pdf',
    subject: 'Mathematics',
    class: 'Grade 9-C',
    uploadDate: '2024-11-12',
    size: '0.8 MB',
    downloads: 89,
    views: 234
  },
  {
    id: '6',
    title: 'Statistics and Probability Notes',
    description: 'Comprehensive notes on mean, median, mode, standard deviation, and basic probability concepts.',
    type: 'pdf',
    subject: 'Mathematics',
    class: 'Grade 10-A',
    uploadDate: '2024-11-10',
    size: '3.1 MB',
    downloads: 56,
    views: 145
  }
];

const TeacherMaterials = () => {
  const [materials, setMaterials] = useState<Material[]>(initialMaterials);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);

  // Form state for upload/edit
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'pdf' as Material['type'],
    subject: 'Mathematics',
    class: 'Grade 10-A',
    url: ''
  });

  const subjects = ['all', ...new Set(materials.map(m => m.subject))];
  const classes = ['all', ...new Set(materials.map(m => m.class))];

  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf': return FileText;
      case 'video': return Video;
      case 'document': return File;
      case 'link': return LinkIcon;
      default: return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pdf': return 'from-red-500 to-red-600';
      case 'video': return 'from-purple-500 to-purple-600';
      case 'document': return 'from-orange-500 to-orange-600';
      case 'link': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'pdf': return 'bg-red-100 text-red-700';
      case 'video': return 'bg-purple-100 text-purple-700';
      case 'document': return 'bg-orange-100 text-orange-700';
      case 'link': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredMaterials = materials.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || m.subject === selectedSubject;
    const matchesType = selectedType === 'all' || m.type === selectedType;
    const matchesClass = selectedClass === 'all' || m.class === selectedClass;

    return matchesSearch && matchesSubject && matchesType && matchesClass;
  });

  const groupedBySubject = filteredMaterials.reduce<Record<string, Material[]>>((acc, material) => {
    if (!acc[material.subject]) acc[material.subject] = [];
    acc[material.subject].push(material);
    return acc;
  }, {});

  // Statistics
  const totalMaterials = materials.length;
  const totalDownloads = materials.reduce((acc, m) => acc + m.downloads, 0);
  const totalViews = materials.reduce((acc, m) => acc + m.views, 0);
  const recentMaterials = materials.filter(m => {
    const uploadDate = new Date(m.uploadDate);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return uploadDate >= weekAgo;
  }).length;

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'pdf',
      subject: 'Mathematics',
      class: 'Grade 10-A',
      url: ''
    });
  };

  const generateId = useCallback(() => {
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(2, 9);
    return `material-${timestamp}-${randomStr}`;
  }, []);

  const handleUpload = useCallback(() => {
    const newMaterial: Material = {
      id: generateId(),
      title: formData.title,
      description: formData.description,
      type: formData.type,
      subject: formData.subject,
      class: formData.class,
      uploadDate: new Date().toISOString().split('T')[0],
      size: formData.type !== 'link' ? '1.0 MB' : undefined,
      downloads: 0,
      views: 0,
      url: formData.type === 'link' ? formData.url : undefined
    };

    setMaterials(prev => [newMaterial, ...prev]);
    setShowUploadModal(false);
    resetForm();
  }, [formData, generateId]);

  const handleEdit = () => {
    if (!editingMaterial) return;

    setMaterials(prev => prev.map(m =>
      m.id === editingMaterial.id
        ? {
            ...m,
            title: formData.title,
            description: formData.description,
            type: formData.type,
            subject: formData.subject,
            class: formData.class,
            url: formData.type === 'link' ? formData.url : undefined
          }
        : m
    ));
    setEditingMaterial(null);
    resetForm();
  };

  const handleDelete = (id: string) => {
    setMaterials(prev => prev.filter(m => m.id !== id));
    setShowDeleteModal(null);
  };

  const openEditModal = (material: Material) => {
    setFormData({
      title: material.title,
      description: material.description,
      type: material.type,
      subject: material.subject,
      class: material.class,
      url: material.url || ''
    });
    setEditingMaterial(material);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-gray-900 text-2xl md:text-3xl font-bold">Learning Materials</h1>
          <p className="text-gray-600 text-sm md:text-base">Upload and manage study resources for your students</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#653dd0] text-white rounded-lg shadow hover:bg-[#5632b8] transition-all text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Material</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#653dd0]/10 flex items-center justify-center">
              <Layers className="w-5 h-5 text-[#653dd0]" />
            </div>
          </div>
          <p className="text-gray-900 text-2xl font-bold">{totalMaterials}</p>
          <p className="text-gray-600 text-sm mt-1">Total Materials</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Download className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-gray-900 text-2xl font-bold">{totalDownloads}</p>
          <p className="text-gray-600 text-sm mt-1">Total Downloads</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Eye className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-gray-900 text-2xl font-bold">{totalViews}</p>
          <p className="text-gray-600 text-sm mt-1">Total Views</p>
        </div>

        <div className="bg-[#653dd0] rounded-xl p-5 text-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-white text-2xl font-bold">{recentMaterials}</p>
          <p className="text-white/90 text-sm mt-1">Added This Week</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-[#653dd0]"
              title="Filter by subject"
            >
              {subjects.map(sub => (
                <option key={sub} value={sub}>
                  {sub === 'all' ? 'All Subjects' : sub}
                </option>
              ))}
            </select>

            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-[#653dd0]"
              title="Filter by class"
            >
              {classes.map(cls => (
                <option key={cls} value={cls}>
                  {cls === 'all' ? 'All Classes' : cls}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Type Filter Pills */}
        <div className="flex gap-2 flex-wrap mt-4">
          {['all', 'pdf', 'video', 'document', 'link'].map(type => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 text-sm rounded-lg border transition-all ${
                selectedType === type
                  ? 'bg-[#653dd0] text-white border-[#653dd0]'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {type === 'all' ? 'All Types' : type.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Materials List */}
      {Object.keys(groupedBySubject).length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <FolderOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 className="text-gray-900 font-semibold text-lg mb-2">No materials found</h3>
          <p className="text-gray-500 text-sm mb-4">Try adjusting your filters or upload new materials</p>
          <button
            onClick={() => setShowUploadModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#653dd0] text-white rounded-lg text-sm font-medium hover:bg-[#5632b8]"
          >
            <Plus className="w-4 h-4" />
            Upload Material
          </button>
        </div>
      ) : (
        Object.keys(groupedBySubject).map(subject => (
          <div key={subject} className="space-y-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-[#653dd0]" />
              <h2 className="text-lg font-semibold text-gray-900">{subject}</h2>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">
                {groupedBySubject[subject].length} items
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {groupedBySubject[subject].map(material => {
                const Icon = getIcon(material.type);

                return (
                  <div
                    key={material.id}
                    className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-all"
                  >
                    <div className="flex gap-4">
                      {/* Icon */}
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getTypeColor(material.type)} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
                        <Icon className="w-7 h-7" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{material.title}</h3>
                            <p className="text-gray-500 text-sm line-clamp-2 mb-2">{material.description}</p>
                          </div>

                          {/* Actions Dropdown */}
                          <div className="relative group">
                            <button
                              type="button"
                              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                              title="More actions"
                            >
                              <MoreVertical className="w-4 h-4 text-gray-500" />
                            </button>
                            <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all min-w-[120px]">
                              <button
                                type="button"
                                onClick={() => openEditModal(material)}
                                className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                              >
                                <Edit className="w-4 h-4" />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setShowDeleteModal(material.id)}
                                className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${getTypeBadgeColor(material.type)}`}>
                            {material.type.toUpperCase()}
                          </span>
                          <span className="text-gray-400 text-xs">•</span>
                          <span className="text-gray-500 text-xs">{material.class}</span>
                          <span className="text-gray-400 text-xs">•</span>
                          <span className="text-gray-500 text-xs">{material.uploadDate}</span>
                          {material.size && (
                            <>
                              <span className="text-gray-400 text-xs">•</span>
                              <span className="text-gray-500 text-xs">{material.size}</span>
                            </>
                          )}
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5" />
                            {material.views} views
                          </span>
                          <span className="flex items-center gap-1">
                            <Download className="w-3.5 h-3.5" />
                            {material.downloads} downloads
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                      <button
                        type="button"
                        className="flex-1 px-3 py-2 bg-[#653dd0] text-white text-sm rounded-lg hover:bg-[#5632b8] flex items-center justify-center gap-2 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        Preview
                      </button>
                      <button
                        type="button"
                        className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(material)}
                        className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Upload New Material</h2>
                <p className="text-gray-500 text-sm">Add a new learning resource for your students</p>
              </div>
              <button title='btn-1'
                type="button"
                onClick={() => { setShowUploadModal(false); resetForm(); }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter material title"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Brief description of the material"
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0] focus:border-transparent resize-none"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Material Type</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['pdf', 'video', 'document', 'link'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, type }))}
                      className={`p-3 rounded-lg border text-center transition-all ${
                        formData.type === type
                          ? 'border-[#653dd0] bg-[#653dd0]/5 text-[#653dd0]'
                          : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {React.createElement(getIcon(type), { className: 'w-5 h-5 mx-auto mb-1' })}
                      <span className="text-xs font-medium">{type.toUpperCase()}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* URL for link type */}
              {formData.type === 'link' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
                  <input
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                    placeholder="https://example.com/resource"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                  />
                </div>
              )}

              {/* File Upload for non-link types */}
              {formData.type !== 'link' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Upload File</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#653dd0] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-400 mt-1">PDF, DOC, MP4 up to 100MB</p>
                  </div>
                </div>
              )}

              {/* Subject & Class */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <select  aria-label='dnf'
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0]"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="English">English</option>
                    <option value="History">History</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                  <select aria-label='ghf'
                    value={formData.class}
                    onChange={(e) => setFormData(prev => ({ ...prev, class: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0]"
                  >
                    <option value="Grade 10-A">Grade 10-A</option>
                    <option value="Grade 10-B">Grade 10-B</option>
                    <option value="Grade 9-A">Grade 9-A</option>
                    <option value="Grade 9-B">Grade 9-B</option>
                    <option value="Grade 9-C">Grade 9-C</option>
                    <option value="Grade 11-A">Grade 11-A</option>
                    <option value="Grade 11-B">Grade 11-B</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                type="button"
                onClick={() => { setShowUploadModal(false); resetForm(); }}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleUpload}
                disabled={!formData.title || !formData.description}
                className="flex-1 px-4 py-2.5 bg-[#653dd0] text-white rounded-lg text-sm font-medium hover:bg-[#5632b8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Material
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingMaterial && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Edit Material</h2>
                <p className="text-gray-500 text-sm">Update the material information</p>
              </div>
              <button title='btn'
                type="button"
                onClick={() => { setEditingMaterial(null); resetForm(); }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input aria-label='input'
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea aria-label='text'
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0] focus:border-transparent resize-none"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Material Type</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['pdf', 'video', 'document', 'link'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, type }))}
                      className={`p-3 rounded-lg border text-center transition-all ${
                        formData.type === type
                          ? 'border-[#653dd0] bg-[#653dd0]/5 text-[#653dd0]'
                          : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {React.createElement(getIcon(type), { className: 'w-5 h-5 mx-auto mb-1' })}
                      <span className="text-xs font-medium">{type.toUpperCase()}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* URL for link type */}
              {formData.type === 'link' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
                  <input aria-label='text'
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                  />
                </div>
              )}

              {/* Subject & Class */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <select aria-label='mon'
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0]"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="English">English</option>
                    <option value="History">History</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                  <select aria-label='test'
                    value={formData.class}
                    onChange={(e) => setFormData(prev => ({ ...prev, class: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#653dd0]"
                  >
                    <option value="Grade 10-A">Grade 10-A</option>
                    <option value="Grade 10-B">Grade 10-B</option>
                    <option value="Grade 9-A">Grade 9-A</option>
                    <option value="Grade 9-B">Grade 9-B</option>
                    <option value="Grade 9-C">Grade 9-C</option>
                    <option value="Grade 11-A">Grade 11-A</option>
                    <option value="Grade 11-B">Grade 11-B</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                type="button"
                onClick={() => { setEditingMaterial(null); resetForm(); }}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleEdit}
                disabled={!formData.title || !formData.description}
                className="flex-1 px-4 py-2.5 bg-[#653dd0] text-white rounded-lg text-sm font-medium hover:bg-[#5632b8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Material?</h2>
              <p className="text-gray-500 text-sm">
                This action cannot be undone. The material will be permanently removed and students will no longer have access to it.
              </p>
            </div>
            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteModal(null)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(showDeleteModal)}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Delete Material
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TeacherMaterials
