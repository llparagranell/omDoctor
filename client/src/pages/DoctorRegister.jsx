import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function DoctorRegister() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    // Basic Info
    fullName: '',
    gender: '',
    dateOfBirth: '',
    mobileNumber: '',
    alternateContact: '',
    email: '',
    
    // Professional Info
    specialization: '',
    qualification: '',
    experienceYears: '',
    
    // License Info
    medicalLicenseNumber: '',
    licenseIssuedBy: '',
    licenseExpiry: '',
    
    // Hospital Info
    hospital: {
      hospitalId: '', // Can be generated or selected
      hospitalName: '',
      department: ''
    },
    
    // Address
    address: {
      street: '',
      city: '',
      state: '',
      pincode: ''
    },
    
    // Availability
    availability: {
      days: [],
      timeSlots: []
    },
    
    consultationFee: '',
    languagesSpoken: []
  })

  const [languageInput, setLanguageInput] = useState('')
  const [timeSlotInput, setTimeSlotInput] = useState('')

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (name.startsWith('address.')) {
      const field = name.split('.')[1]
      setFormData({
        ...formData,
        address: {
          ...formData.address,
          [field]: value
        }
      })
    } else if (name.startsWith('hospital.')) {
      const field = name.split('.')[1]
      setFormData({
        ...formData,
        hospital: {
          ...formData.hospital,
          [field]: value
        }
      })
    } else if (name.startsWith('availability.')) {
      const field = name.split('.')[1]
      setFormData({
        ...formData,
        availability: {
          ...formData.availability,
          [field]: value
        }
      })
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value
      })
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

  const toggleDay = (day) => {
    const days = formData.availability.days.includes(day)
      ? formData.availability.days.filter(d => d !== day)
      : [...formData.availability.days, day]
    
    setFormData({
      ...formData,
      availability: {
        ...formData.availability,
        days
      }
    })
  }

  const addTimeSlot = () => {
    if (timeSlotInput.trim() && /^\d{2}:\d{2}-\d{2}:\d{2}$/.test(timeSlotInput.trim())) {
      setFormData({
        ...formData,
        availability: {
          ...formData.availability,
          timeSlots: [...formData.availability.timeSlots, timeSlotInput.trim()]
        }
      })
      setTimeSlotInput('')
    }
  }

  const removeTimeSlot = (index) => {
    setFormData({
      ...formData,
      availability: {
        ...formData.availability,
        timeSlots: formData.availability.timeSlots.filter((_, i) => i !== index)
      }
    })
  }

  const addLanguage = () => {
    if (languageInput.trim()) {
      setFormData({
        ...formData,
        languagesSpoken: [...formData.languagesSpoken, languageInput.trim()]
      })
      setLanguageInput('')
    }
  }

  const removeLanguage = (index) => {
    setFormData({
      ...formData,
      languagesSpoken: formData.languagesSpoken.filter((_, i) => i !== index)
    })
  }

  const validateStep = (step) => {
    const newErrors = {}

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
      if (!formData.gender) newErrors.gender = 'Gender is required'
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required'
      if (!formData.mobileNumber.trim()) newErrors.mobileNumber = 'Mobile number is required'
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required'
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid'
      }
    }

    if (step === 2) {
      if (!formData.specialization.trim()) newErrors.specialization = 'Specialization is required'
      if (!formData.qualification.trim()) newErrors.qualification = 'Qualification is required'
      if (!formData.medicalLicenseNumber.trim()) newErrors.medicalLicenseNumber = 'Medical license number is required'
      if (!formData.licenseIssuedBy.trim()) newErrors.licenseIssuedBy = 'License issued by is required'
      if (!formData.licenseExpiry) newErrors.licenseExpiry = 'License expiry date is required'
    }

    if (step === 3) {
      if (!formData.hospital.hospitalName.trim()) newErrors['hospital.hospitalName'] = 'Hospital name is required'
      if (!formData.hospital.department.trim()) newErrors['hospital.department'] = 'Department is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateStep(currentStep)) {
      return
    }

    setLoading(true)
    
    try {
      // Prepare data for API
      const doctorData = {
        ...formData,
        dateOfBirth: formData.dateOfBirth ? new Date(formData.dateOfBirth) : null,
        licenseExpiry: formData.licenseExpiry ? new Date(formData.licenseExpiry) : null,
        experienceYears: formData.experienceYears ? parseFloat(formData.experienceYears) : null,
        consultationFee: formData.consultationFee ? parseFloat(formData.consultationFee) : 0,
        hospital: {
          ...formData.hospital,
          hospitalId: formData.hospital.hospitalId || '000000000000000000000000' // Placeholder ObjectId
        }
      }

      const response = await axios.post('http://localhost:5000/api/doctors', doctorData)
      
      if (response.data.success) {
        alert('Doctor registered successfully!')
        navigate('/doctor')
      }
    } catch (error) {
      console.error('Registration error:', error)
      alert(error.response?.data?.message || 'Failed to register doctor. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const steps = [
    { number: 1, title: 'Personal Information' },
    { number: 2, title: 'Professional Details' },
    { number: 3, title: 'Hospital & Availability' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Doctor Registration</h1>
          <p className="text-gray-600">Complete your profile to join our medical platform</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      currentStep >= step.number
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {step.number}
                  </div>
                  <p className="mt-2 text-xs font-medium text-gray-600 text-center">{step.title}</p>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 ${
                      currentStep > step.number ? 'bg-indigo-600' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white text-center">
              Step {currentStep} of {steps.length}: {steps[currentStep - 1].title}
            </h2>
          </div>

          <form onSubmit={currentStep === 3 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }} className="px-8 py-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                      errors.fullName ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Dr. John Doe"
                  />
                  {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="gender" className="block text-sm font-semibold text-gray-700 mb-2">
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                        errors.gender ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender}</p>}
                  </div>

                  <div>
                    <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-gray-700 mb-2">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                        errors.dateOfBirth ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                    />
                    {errors.dateOfBirth && <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="mobileNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="mobileNumber"
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                        errors.mobileNumber ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="+1234567890"
                    />
                    {errors.mobileNumber && <p className="mt-1 text-sm text-red-600">{errors.mobileNumber}</p>}
                  </div>

                  <div>
                    <label htmlFor="alternateContact" className="block text-sm font-semibold text-gray-700 mb-2">
                      Alternate Contact
                    </label>
                    <input
                      type="tel"
                      id="alternateContact"
                      name="alternateContact"
                      value={formData.alternateContact}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="doctor@example.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                <div className="border-t pt-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Address</h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="address.street" className="block text-sm font-semibold text-gray-700 mb-2">
                        Street Address
                      </label>
                      <input
                        type="text"
                        id="address.street"
                        name="address.street"
                        value={formData.address.street}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="Street address"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="address.city" className="block text-sm font-semibold text-gray-700 mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          id="address.city"
                          name="address.city"
                          value={formData.address.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          placeholder="City"
                        />
                      </div>

                      <div>
                        <label htmlFor="address.state" className="block text-sm font-semibold text-gray-700 mb-2">
                          State
                        </label>
                        <input
                          type="text"
                          id="address.state"
                          name="address.state"
                          value={formData.address.state}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          placeholder="State"
                        />
                      </div>

                      <div>
                        <label htmlFor="address.pincode" className="block text-sm font-semibold text-gray-700 mb-2">
                          Pincode
                        </label>
                        <input
                          type="text"
                          id="address.pincode"
                          name="address.pincode"
                          value={formData.address.pincode}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          placeholder="Pincode"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Professional Details */}
            {currentStep === 2 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="specialization" className="block text-sm font-semibold text-gray-700 mb-2">
                    Specialization <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="specialization"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      errors.specialization ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="e.g., Cardiology, Neurology, General Medicine"
                  />
                  {errors.specialization && <p className="mt-1 text-sm text-red-600">{errors.specialization}</p>}
                </div>

                <div>
                  <label htmlFor="qualification" className="block text-sm font-semibold text-gray-700 mb-2">
                    Qualification <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="qualification"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      errors.qualification ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="e.g., MBBS, MD, MS"
                  />
                  {errors.qualification && <p className="mt-1 text-sm text-red-600">{errors.qualification}</p>}
                </div>

                <div>
                  <label htmlFor="experienceYears" className="block text-sm font-semibold text-gray-700 mb-2">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    id="experienceYears"
                    name="experienceYears"
                    value={formData.experienceYears}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Years"
                  />
                </div>

                <div className="border-t pt-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Medical License Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="medicalLicenseNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                        Medical License Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="medicalLicenseNumber"
                        name="medicalLicenseNumber"
                        value={formData.medicalLicenseNumber}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                          errors.medicalLicenseNumber ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="License number"
                      />
                      {errors.medicalLicenseNumber && <p className="mt-1 text-sm text-red-600">{errors.medicalLicenseNumber}</p>}
                    </div>

                    <div>
                      <label htmlFor="licenseIssuedBy" className="block text-sm font-semibold text-gray-700 mb-2">
                        License Issued By <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="licenseIssuedBy"
                        name="licenseIssuedBy"
                        value={formData.licenseIssuedBy}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                          errors.licenseIssuedBy ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="e.g., Medical Council"
                      />
                      {errors.licenseIssuedBy && <p className="mt-1 text-sm text-red-600">{errors.licenseIssuedBy}</p>}
                    </div>

                    <div>
                      <label htmlFor="licenseExpiry" className="block text-sm font-semibold text-gray-700 mb-2">
                        License Expiry Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        id="licenseExpiry"
                        name="licenseExpiry"
                        value={formData.licenseExpiry}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                          errors.licenseExpiry ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                      />
                      {errors.licenseExpiry && <p className="mt-1 text-sm text-red-600">{errors.licenseExpiry}</p>}
                    </div>
                  </div>
                </div>

                <div className="border-t pt-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Languages Spoken</h3>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={languageInput}
                      onChange={(e) => setLanguageInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="Add language (press Enter)"
                    />
                    <button
                      type="button"
                      onClick={addLanguage}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.languagesSpoken.map((language, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2"
                      >
                        {language}
                        <button
                          type="button"
                          onClick={() => removeLanguage(index)}
                          className="text-blue-700 hover:text-blue-900"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="consultationFee" className="block text-sm font-semibold text-gray-700 mb-2">
                    Consultation Fee (₹)
                  </label>
                  <input
                    type="number"
                    id="consultationFee"
                    name="consultationFee"
                    value={formData.consultationFee}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Hospital & Availability */}
            {currentStep === 3 && (
              <div className="space-y-5">
                <div className="border-b pb-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Hospital Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="hospital.hospitalName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Hospital Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="hospital.hospitalName"
                        name="hospital.hospitalName"
                        value={formData.hospital.hospitalName}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                          errors['hospital.hospitalName'] ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Hospital name"
                      />
                      {errors['hospital.hospitalName'] && <p className="mt-1 text-sm text-red-600">{errors['hospital.hospitalName']}</p>}
                    </div>

                    <div>
                      <label htmlFor="hospital.department" className="block text-sm font-semibold text-gray-700 mb-2">
                        Department <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="hospital.department"
                        name="hospital.department"
                        value={formData.hospital.department}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                          errors['hospital.department'] ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="e.g., Cardiology, Neurology"
                      />
                      {errors['hospital.department'] && <p className="mt-1 text-sm text-red-600">{errors['hospital.department']}</p>}
                    </div>

                    <div>
                      <label htmlFor="hospital.hospitalId" className="block text-sm font-semibold text-gray-700 mb-2">
                        Hospital ID (Optional)
                      </label>
                      <input
                        type="text"
                        id="hospital.hospitalId"
                        name="hospital.hospitalId"
                        value={formData.hospital.hospitalId}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="Leave empty if not available"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Availability</h3>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Available Days
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {weekDays.map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => toggleDay(day)}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            formData.availability.days.includes(day)
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Time Slots (Format: HH:MM-HH:MM)
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={timeSlotInput}
                        onChange={(e) => setTimeSlotInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTimeSlot())}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        placeholder="e.g., 10:00-13:00"
                      />
                      <button
                        type="button"
                        onClick={addTimeSlot}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">Format: HH:MM-HH:MM (e.g., 09:00-12:00)</p>
                    <div className="flex flex-wrap gap-2">
                      {formData.availability.timeSlots.map((slot, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-2"
                        >
                          {slot}
                          <button
                            type="button"
                            onClick={() => removeTimeSlot(index)}
                            className="text-green-700 hover:text-green-900"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  currentStep === 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Previous
              </button>

              {currentStep < 3 ? (
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-cyan-700 transition-all transform hover:scale-105"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-cyan-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Registering...' : 'Register Doctor'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default DoctorRegister

