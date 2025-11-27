import React, { ChangeEvent, FormEvent, useState } from 'react'
import { X } from 'lucide-react'

interface FormData {
  name: string;
  email: string;
  id: string;
  class: string;
  year: string;
  phone: string;
  guardianName: string;
  guardianContact: string;
  address: string;
  hobbies: string;
  image: string;
  status:""
}

interface StudentAddProps {
  onClose: () => void;
  onSubmit?: (data: FormData) => void;
}

const StudentAdd = ({ onClose, onSubmit }: StudentAddProps) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    id: '',
    class: '',
    year: '',
    phone: '',
    guardianName: '',
    guardianContact: '',
    address: '',
    hobbies: '',
    status:'',
    image: '',
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (onSubmit) {
      onSubmit(formData)
    }
    onClose()
  }

  return (
    <div>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="absolute inset-0 bg-black/40"
          onClick={onClose}
          aria-hidden
        />
        <div className="relative w-full max-w-xl bg-white rounded-xl shadow-lg p-6 z-10">
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-md hover:bg-gray-100"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Add New Student
          </h3>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Personal Information */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-700 border-b pb-2">Personal Information</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-600">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    placeholder="Enter full name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-600">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    placeholder="Enter email address"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="id" className="block text-sm font-medium text-gray-600">
                    Student ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="id"
                    placeholder="Enter student ID"
                    name="id"
                    value={formData.id}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border text-black border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-600">
                    Phone
                  </label>
                  <input
                    id="phone"
                    placeholder="Enter phone number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-700 border-b pb-2">Academic Information</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="class" className="block text-sm font-medium text-gray-600">
                    Class
                  </label>
                  <input
                    id="class"
                    placeholder="e.g. Grade 10-A"
                    name="class"
                    value={formData.class}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="year" className="block text-sm font-medium text-gray-600">
                    Year
                  </label>
                  <input
                    id="year"
                    placeholder="Enter academic year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Guardian Information */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-700 border-b pb-2">Guardian Information</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="guardianName" className="block text-sm font-medium text-gray-600">
                    Guardian Name
                  </label>
                  <input
                    id="guardianName"
                    placeholder="Enter guardian name"
                    name="guardianName"
                    value={formData.guardianName}
                    onChange={handleChange}
                    className="w-full text-gray-500  px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="guardianContact" className="block text-black text-sm font-medium text-gray-600">
                    Guardian Contact
                  </label>
                  <input
                    id="guardianContact"
                    placeholder="Enter guardian contact"
                    name="guardianContact"
                    value={formData.guardianContact}
                    onChange={handleChange}
                    className="w-full text-black px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-700 border-b pb-2">Additional Information</h4>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-600">
                    Address
                  </label>
                  <input
                    id="address"
                    placeholder="Enter full address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full text-black  px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="hobbies" className="block text-sm font-medium text-gray-600">
                    Hobbies
                  </label>
                  <input
                    id="hobbies"
                    placeholder="e.g. Reading, Sports, Music"
                    name="hobbies"
                    value={formData.hobbies}
                    onChange={handleChange}
                    className="w-full px-3 text-black py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="image" className="block text-sm font-medium text-gray-600">
                    Profile Image URL
                  </label>
                  <input
                    id="image"
                    placeholder="Enter image URL (optional)"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    className="w-full px-3 text-black py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-400 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white text-sm font-medium"
              >
                Add Student
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default StudentAdd
