import { useState } from "react";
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
} from "lucide-react";

interface Material {
  id: string;
  title: string;
  type: "pdf" | "video" | "document" | "link";
  subject: string;
  teacher: string;
  uploadDate: string;
  size?: string;
}

export function StudentsMaterials() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const materials: Material[] = [
    {
      id: "1",
      title: "Introduction to Trigonometry - Chapter 5",
      type: "pdf",
      subject: "Mathematics",
      teacher: "Mr. John Smith",
      uploadDate: "2024-11-20",
      size: "2.4 MB",
    },
    {
      id: "2",
      title: "Quadratic Equations Video Lecture",
      type: "video",
      subject: "Mathematics",
      teacher: "Mr. John Smith",
      uploadDate: "2024-11-18",
      size: "156 MB",
    },
    {
      id: "3",
      title: "Newton's Laws of Motion - Complete Notes",
      type: "pdf",
      subject: "Physics",
      teacher: "Dr. Michael Brown",
      uploadDate: "2024-11-17",
      size: "3.1 MB",
    },
    {
      id: "4",
      title: "Organic Chemistry Basics",
      type: "document",
      subject: "Chemistry",
      teacher: "Ms. Emily Davis",
      uploadDate: "2024-11-15",
      size: "1.8 MB",
    },
    {
      id: "5",
      title: "Shakespeare's Macbeth - Analysis",
      type: "pdf",
      subject: "English",
      teacher: "Ms. Sarah Williams",
      uploadDate: "2024-11-14",
      size: "2.2 MB",
    },
    {
      id: "6",
      title: "Khan Academy - Calculus Fundamentals",
      type: "link",
      subject: "Mathematics",
      teacher: "Mr. John Smith",
      uploadDate: "2024-11-12",
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return FileText;
      case "video":
        return Video;
      case "document":
        return File;
      case "link":
        return LinkIcon;
      default:
        return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "pdf":
        return "from-red-500 to-red-600";
      case "video":
        return "from-purple-500 to-purple-600";
      case "document":
        return "from-orange-500 to-orange-600";
      case "link":
        return "from-green-500 to-green-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const subjects = ["all", ...new Set(materials.map((m) => m.subject))];

  const filteredMaterials = materials.filter((m) => {
    const matchesSearch =
      m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSubject = selectedSubject === "all" || m.subject === selectedSubject;
    const matchesType = selectedType === "all" || m.type === selectedType;

    return matchesSearch && matchesSubject && matchesType;
  });

  const groupedBySubject = filteredMaterials.reduce<Record<string, Material[]>>(
    (acc, material) => {
      if (!acc[material.subject]) acc[material.subject] = [];
      acc[material.subject].push(material);
      return acc;
    },
    {}
  );

  return (
    <div className="space-y-8 flex-1 w-full overflow-hidden">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Study Materials</h1>
        <p className="text-gray-600 mt-1">
          Your learning materials organized neatly by subjects and types
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <Layers className="w-6 h-6 text-blue-600" />
          <div>
            <p className="text-gray-500 text-sm">Total Materials</p>
            <p className="text-lg text-gray-400 font-semibold">{materials.length}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-green-600" />
          <div>
            <p className="text-gray-500 text-sm">Subjects</p>
            <p className="text-lg text-gray-400 font-semibold">
              {subjects.length - 1}
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <Clock className="w-6 h-6 text-yellow-600" />
          <div>
            <p className="text-gray-500 text-sm">Recently Added</p>
            <p className="text-lg text-gray-400 font-semibold">6</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <FileText className="w-6 h-6 text-red-600" />
          <div>
            <p className="text-gray-500 text-sm">PDF Files</p>
            <p className="text-lg text-gray-400 font-semibold">
              {materials.filter((m) => m.type === "pdf").length}
            </p>
          </div>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-gray-600 pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          {/* Subject Filter */}
          <select aria-label="fgfy"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-blue-500"
          >
            {subjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub === "all" ? "All Subjects" : sub}
              </option>
            ))}
          </select>
        </div>

        {/* Type Filter */}
        <div className="flex gap-3 flex-wrap pb-2">
          {["all", "pdf", "video", "document", "link"].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 text-sm rounded-lg border transition ${
                selectedType === type
                  ? "bg-gray-900 text-white"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {type === "all" ? "All Types" : type.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped by Subject */}
      {Object.keys(groupedBySubject).map((subject) => (
        <div key={subject} className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">{subject}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {groupedBySubject[subject].map((material) => {
              const Icon = getIcon(material.type);

              return (
                <div
                  key={material.id}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
                >
                  <div className="flex gap-4">
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${getTypeColor(
                        material.type
                      )} rounded-xl flex items-center justify-center text-white shadow-md`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {material.title}
                      </h3>

                      <p className="text-sm text-gray-600">
                        {material.teacher} • {material.uploadDate}
                      </p>

                      {material.size && (
                        <p className="text-xs text-gray-500 mt-1">
                          File size: {material.size}
                        </p>
                      )}

                      <div className="flex gap-2 mt-4">
                        <button className="flex-1 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 flex items-center justify-center gap-2">
                          <Eye className="w-4 h-4" /> View
                        </button>
                        <button title="btn" className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
