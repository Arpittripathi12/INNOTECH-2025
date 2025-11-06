import { useState, useEffect } from 'react'

const WorkerProfile = ({ user, onProfileUpdate }) => {
  const [profile, setProfile] = useState({
    profession: '',
    experience: '',
    skills: [],
    hourlyRate: '',
    availability: 'available',
    description: '',
    location: '',
    languages: [],
    certifications: [],
    workingHours: { start: '09:00', end: '18:00' }
  })
  const [isEditing, setIsEditing] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  const [newLanguage, setNewLanguage] = useState('')
  const [newCertification, setNewCertification] = useState('')
  const [loading, setLoading] = useState(false)

  const skillSuggestions = [
    'Plumbing', 'Electrical Work', 'Carpentry', 'Painting', 'Masonry', 'Gardening',
    'Cleaning', 'Cooking', 'Driving', 'Repair Work', 'Construction', 'Welding',
    'Tiling', 'Roofing', 'HVAC', 'Appliance Repair', 'Landscaping', 'Interior Design'
  ]

  const languageOptions = ['Hindi', 'English', 'Bengali', 'Telugu', 'Marathi', 'Tamil', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi']

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      // This would save the profile to the API
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
      setIsEditing(false)
      onProfileUpdate()
    } catch (error) {
      console.error('Error saving profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const addSkill = (skill) => {
    if (skill && !profile.skills.includes(skill)) {
      setProfile(prev => ({ ...prev, skills: [...prev.skills, skill] }))
      setNewSkill('')
    }
  }

  const removeSkill = (skillToRemove) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }))
  }

  const addLanguage = (language) => {
    if (language && !profile.languages.includes(language)) {
      setProfile(prev => ({ ...prev, languages: [...prev.languages, language] }))
      setNewLanguage('')
    }
  }

  const removeLanguage = (langToRemove) => {
    setProfile(prev => ({
      ...prev,
      languages: prev.languages.filter(lang => lang !== langToRemove)
    }))
  }

  const addCertification = () => {
    if (newCertification && !profile.certifications.includes(newCertification)) {
      setProfile(prev => ({ ...prev, certifications: [...prev.certifications, newCertification] }))
      setNewCertification('')
    }
  }

  const removeCertification = (certToRemove) => {
    setProfile(prev => ({
      ...prev,
      certifications: prev.certifications.filter(cert => cert !== certToRemove)
    }))
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-white flex items-center">
          <span className="text-4xl mr-3 animate-bounce">👤</span>
          Worker Profile
        </h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center space-x-2"
        >
          <span>{isEditing ? '📝' : '✏️'}</span>
          <span>{isEditing ? 'Editing Mode' : 'Edit Profile'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full mx-auto mb-6 flex items-center justify-center text-6xl border-4 border-white/20">
              👷♂️
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{user?.name}</h3>
            <p className="text-blue-300 font-medium mb-4">{profile.profession || 'Add your profession'}</p>
            <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
              profile.availability === 'available' 
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
                : 'bg-gradient-to-r from-red-500 to-rose-600 text-white'
            }`}>
              <span className="mr-2">{profile.availability === 'available' ? '🟢' : '🔴'}</span>
              {profile.availability === 'available' ? 'Available' : 'Busy'}
            </div>
            
            {isEditing && (
              <div className="mt-4">
                <select
                  value={profile.availability}
                  onChange={(e) => setProfile(prev => ({ ...prev, availability: e.target.value }))}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="available">Available</option>
                  <option value="busy">Busy</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="mt-6 space-y-4">
            {[
              { label: 'Experience', value: profile.experience || 'Not specified', icon: '⭐' },
              { label: 'Hourly Rate', value: profile.hourlyRate ? `₹${profile.hourlyRate}/hr` : 'Not set', icon: '💰' },
              { label: 'Location', value: profile.location || 'Not specified', icon: '📍' }
            ].map((stat, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{stat.icon}</span>
                  <div>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                    <p className="text-white font-medium">{stat.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="text-2xl mr-2">📋</span>
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Profession</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.profession}
                    onChange={(e) => setProfile(prev => ({ ...prev, profession: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="e.g., Plumber, Electrician"
                  />
                ) : (
                  <p className="text-white bg-white/5 px-4 py-3 rounded-xl">{profile.profession || 'Not specified'}</p>
                )}
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Experience</label>
                {isEditing ? (
                  <select
                    value={profile.experience}
                    onChange={(e) => setProfile(prev => ({ ...prev, experience: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="">Select Experience</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5-10 years">5-10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                ) : (
                  <p className="text-white bg-white/5 px-4 py-3 rounded-xl">{profile.experience || 'Not specified'}</p>
                )}
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Hourly Rate (₹)</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={profile.hourlyRate}
                    onChange={(e) => setProfile(prev => ({ ...prev, hourlyRate: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="e.g., 200"
                  />
                ) : (
                  <p className="text-white bg-white/5 px-4 py-3 rounded-xl">{profile.hourlyRate ? `₹${profile.hourlyRate}/hr` : 'Not set'}</p>
                )}
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Location</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="e.g., Mumbai, Delhi"
                  />
                ) : (
                  <p className="text-white bg-white/5 px-4 py-3 rounded-xl">{profile.location || 'Not specified'}</p>
                )}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="text-2xl mr-2">🛠️</span>
              Skills & Expertise
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {profile.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2"
                >
                  <span>{skill}</span>
                  {isEditing && (
                    <button
                      onClick={() => removeSkill(skill)}
                      className="text-white hover:text-red-300 transition-colors duration-200"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="space-y-3">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Add a skill"
                    onKeyPress={(e) => e.key === 'Enter' && addSkill(newSkill)}
                  />
                  <button
                    onClick={() => addSkill(newSkill)}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillSuggestions.filter(skill => !profile.skills.includes(skill)).map((skill, index) => (
                    <button
                      key={index}
                      onClick={() => addSkill(skill)}
                      className="bg-white/10 text-gray-300 px-3 py-1 rounded-full text-sm hover:bg-white/20 hover:text-white transition-all duration-200"
                    >
                      + {skill}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Languages */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="text-2xl mr-2">🗣️</span>
              Languages
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {profile.languages.map((language, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2"
                >
                  <span>{language}</span>
                  {isEditing && (
                    <button
                      onClick={() => removeLanguage(language)}
                      className="text-white hover:text-red-300 transition-colors duration-200"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex flex-wrap gap-2">
                {languageOptions.filter(lang => !profile.languages.includes(lang)).map((language, index) => (
                  <button
                    key={index}
                    onClick={() => addLanguage(language)}
                    className="bg-white/10 text-gray-300 px-3 py-1 rounded-full text-sm hover:bg-white/20 hover:text-white transition-all duration-200"
                  >
                    + {language}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="text-2xl mr-2">📝</span>
              About Me
            </h3>
            {isEditing ? (
              <textarea
                value={profile.description}
                onChange={(e) => setProfile(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                placeholder="Tell customers about your experience, work quality, and what makes you special..."
              />
            ) : (
              <p className="text-gray-300 leading-relaxed">
                {profile.description || 'No description added yet. Add a description to help customers understand your expertise and work quality.'}
              </p>
            )}
          </div>

          {/* Working Hours */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="text-2xl mr-2">⏰</span>
              Working Hours
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Start Time</label>
                {isEditing ? (
                  <input
                    type="time"
                    value={profile.workingHours.start}
                    onChange={(e) => setProfile(prev => ({ 
                      ...prev, 
                      workingHours: { ...prev.workingHours, start: e.target.value }
                    }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                ) : (
                  <p className="text-white bg-white/5 px-4 py-3 rounded-xl">{profile.workingHours.start}</p>
                )}
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">End Time</label>
                {isEditing ? (
                  <input
                    type="time"
                    value={profile.workingHours.end}
                    onChange={(e) => setProfile(prev => ({ 
                      ...prev, 
                      workingHours: { ...prev.workingHours, end: e.target.value }
                    }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                ) : (
                  <p className="text-white bg-white/5 px-4 py-3 rounded-xl">{profile.workingHours.end}</p>
                )}
              </div>
            </div>
          </div>

          {/* Portfolio & Certifications */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="text-2xl mr-2">🏆</span>
              Certifications & Achievements
            </h3>
            <div className="space-y-3">
              {profile.certifications && profile.certifications.length > 0 ? (
                profile.certifications.map((cert, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">🎓</span>
                        <span className="text-white font-medium">{cert}</span>
                      </div>
                      {isEditing && (
                        <button
                          onClick={() => removeCertification(cert)}
                          className="text-red-400 hover:text-red-300 transition-colors duration-200"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-center py-4">No certifications added yet</p>
              )}
              
              {isEditing && (
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Add certification or achievement"
                    onKeyPress={(e) => e.key === 'Enter' && addCertification()}
                  />
                  <button
                    onClick={addCertification}
                    className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-xl hover:from-purple-600 hover:to-pink-700 transition-all duration-300"
                  >
                    Add
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Reviews & Ratings */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="text-2xl mr-2">⭐</span>
              Reviews & Ratings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-1">4.8</div>
                <div className="text-yellow-400 text-lg mb-1">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-400 text-sm">Average Rating</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">127</div>
                <p className="text-gray-400 text-sm">Total Reviews</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">98%</div>
                <p className="text-gray-400 text-sm">Satisfaction Rate</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {[
                { name: 'Rajesh Kumar', rating: 5, comment: 'Excellent work! Very professional and completed on time.', date: '2 days ago' },
                { name: 'Priya Sharma', rating: 5, comment: 'Great service, highly recommended!', date: '1 week ago' },
                { name: 'Amit Singh', rating: 4, comment: 'Good work quality, will hire again.', date: '2 weeks ago' }
              ].map((review, index) => (
                <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-medium">{review.name}</h4>
                      <div className="text-yellow-400 text-sm">{'⭐'.repeat(review.rating)}</div>
                    </div>
                    <span className="text-gray-400 text-xs">{review.date}</span>
                  </div>
                  <p className="text-gray-300 text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visibility Settings */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="text-2xl mr-2">👁️</span>
              Profile Visibility
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-medium">Show Profile to Customers</h4>
                  <p className="text-gray-400 text-sm">Allow customers to find and book your services</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-blue-500 peer-checked:to-purple-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-medium">Accept New Bookings</h4>
                  <p className="text-gray-400 text-sm">Receive new booking requests from customers</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-green-500 peer-checked:to-emerald-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Save Button */}
          {isEditing && (
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setIsEditing(false)}
                className="bg-white/10 text-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-white/20 hover:text-white transition-all duration-300 border border-white/20"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                disabled={loading}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <span>💾</span>
                    <span>Save Profile</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default WorkerProfile