"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, User, GraduationCap, BookOpen, Sparkles, Users, Building2 } from "lucide-react"

const timetableData = {
  "Section A": [
    {
      id: 1,
      course: "CS-605-P",
      instructor: "Ms. Wajeeha Azmat",
      time: "9:40-10:30, 10:30-11:20",
      day: "Monday",
      room: "Second Floor Lab#2",
      type: "Practical",
    },
    {
      id: 2,
      course: "CS-603-P",
      time: "11:20-12:10, 12:10-1:00",
      day: "Monday",
      room: "Second Floor Lab#2",
      type: "Practical",
    },
    {
      id: 3,
      course: "ARE-508",
      time: "2:00-2:50, 2:50-3:40, 3:40-4:30",
      day: "Tuesday",
      room: "Ground Floor R#2",
      type: "Theory",
    },
    {
      id: 4,
      course: "BBA-603",
      time: "9:40-10:30, 10:30-11:20, 11:20-12:10",
      day: "Tuesday",
      room: "Eng-Block-3F R#1",
      type: "Theory",
    },
    {
      id: 5,
      course: "CS-601-T",
      time: "9:40-10:30, 10:30-11:20, 11:20-12:10",
      day: "Wednesday",
      room: "CS-LTR",
      type: "Theory",
    },
    {
      id: 6,
      course: "IT-601-T",
      time: "8:00-9:40",
      day: "Wednesday",
      room: "Eng-Block-GF R#2",
      type: "Theory"
    },
    {
      id: 7,
      course: "CS-605-T",
      instructor: "Ms. Wajeeha Azmat",
      time: "9:40-10:30, 10:30-11:20",
      day: "Thursday",
      room: "First Floor Lab#2",
      type: "Theory"
    },
    {
      id: 8,
      course: "IT-601-P",
      time: "11:20-1:00",
      day: "Thursday",
      room: "IT-Building R#2",
      type: "Practical"
    },
    {
      id: 9,
      course: "CS-603-T",
      time: "8:00-9:40",
      day: "Thursday",
      room: " IT-Building CS-Lab",
      type: "Theory",
    }
    
  ],
  "Section B": [
    {
      id: 10,
      course: "CS-603-P",
      time: "11:20-1:00",
      day: "Monday",
      room: "Second Floor Lab#2",
      type: "Practical",
    },
    {
      id: 11,
      course: "CS-605-P",
      instructor: "Dr. Ahmed Mateen",
      time: "9:40-10:30, 10:30-11:20",
      day: "Monday",
      room: " IT-Building R#1",
      type: "Practical"
    },
    {
      id: 12,
      course: "ARE-508",
      time: "2:00-2:50, 2:50-3:40, 3:40-4:30",
      day: "Tuesday",
      room: "Ground Floor R#2",
      type: "Theory",
    },
    {
      id: 13,
      course: "BBA-603",
      time: "9:40-10:30, 10:30-11:20, 11:20-12:10",
      day: "Tuesday",
      room: "Eng-Block-3F R#1",
      type: "Theory",
    },
    {
      id: 14,
      course: "CS-601-T",
      time: "9:40-10:30, 10:30-11:20, 11:20-12:10",
      day: "Wednesday",
      room: "CS-LTR",
      type: "Theory",
    },
    {
      id: 15,
      course: "IT-601-T",
      time: "8:00-9:40",
      day: "Wednesday",
      room: "Eng-Block-GF R#2",
      type: "Theory"
    },
    {
      id: 16,
      course: "IT-601-P",
      time: "11:20-1:00",
      day: "Thursday",
      room: "IT-Building R#2",
      type: "Practical"
    },
    {
      id: 17,
      course: "CS-603-T",
      time: "8:00-9:40",
      day: "Thursday",
      room: " IT-Building CS-Lab",
      type: "Theory",
    },
    {
      id: 18,
      course: "CS-605-T",
      instructor: "Dr. Ahmed Mateen",
      time: "9:40-10:30, 10:30-11:20",
      day: "Thursday",
      room: " DSA Building R#1",
      type: "Theory"
    }
  ]}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

export default function TimetableDashboard() {
  const [selectedSection, setSelectedSection] = useState<"Section A" | "Section B">("Section A")

  const getTypeColor = (type: string) => {
    return type === "Practical"
      ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-200 border-purple-400/30 shadow-lg electric-shadow"
      : "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-200 border-cyan-400/30 shadow-lg electric-shadow"
  }

  const getClassesByDay = (day: string) => {
    return timetableData[selectedSection].filter((cls) => cls.day === day)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-violet-900 relative overflow-hidden">
      {/* Enhanced electric background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-cyan-400/30 via-blue-500/20 to-violet-500/30 rounded-full blur-3xl animate-pulse-glow"></div>
        <div 
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-500/30 via-pink-500/20 to-cyan-400/30 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        ></div>
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-lime-400/20 via-emerald-500/15 to-cyan-400/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
        
        {/* Moving electric lines */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent animate-pulse"></div>
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-400/50 to-transparent animate-pulse" style={{ animationDelay: "1s" }}></div>
          <div className="absolute left-0 top-1/3 w-full h-px bg-gradient-to-r from-transparent via-lime-400/50 to-transparent animate-pulse" style={{ animationDelay: "2s" }}></div>
        </div>
      </div>

      <header className="bg-slate-900/80 backdrop-blur-xl border-b border-cyan-400/20 shadow-2xl sticky top-0 z-50 neon-border">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between h-auto sm:h-24 py-4 sm:py-0 gap-4 sm:gap-0">
            <div className="flex items-center space-x-4 sm:space-x-6">
              <div className="flex items-center space-x-2 sm:space-x-4">
                <div className="relative p-4 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl shadow-2xl electric-shadow animate-glow">
                  <GraduationCap className="h-10 w-10 text-white neon-text" />
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-lime-400 to-green-500 rounded-full animate-ping"></div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-r from-lime-400/30 to-green-500/30 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent neon-text">
                    UAF Computer Science
                  </h1>
                  <p className="text-xs sm:text-sm text-cyan-400 font-semibold tracking-wide animate-glow">Winter Semester 2025-26</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4 bg-gradient-to-r from-slate-800/80 to-blue-900/80 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl border border-cyan-400/30 shadow-lg electric-shadow">
              <Sparkles className="h-5 w-5 text-cyan-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold text-cyan-300 tracking-wide neon-text">BSCS 7th Semester</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-6 sm:py-12 relative z-10">
        <div className="mb-10 sm:mb-16 animate-fade-in">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent mb-2 sm:mb-4 neon-text">
              Choose Your Section
            </h2>
            <p className="text-cyan-100 text-base sm:text-lg font-medium">Select your section to view the weekly schedule</p>
          </div>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 w-full max-w-xs sm:max-w-none mx-auto">
            {(["Section A", "Section B"] as const).map((section, index) => (
              <div
                key={section}
                onClick={() => setSelectedSection(section)}
                className={`w-full sm:w-auto px-6 sm:px-10 md:px-16 py-3 sm:py-4 md:py-5 text-base sm:text-lg md:text-xl font-bold transition-all duration-500 transform hover:scale-105 hover:rotate-1 relative overflow-hidden cursor-pointer rounded-2xl neon-border md:min-w-[180px] ${
                  selectedSection === section
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-2xl electric-shadow animate-glow"
                    : "bg-slate-800/70 text-cyan-300 hover:bg-slate-700/80 hover:electric-shadow border-cyan-400/30"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className={`relative z-10 ${selectedSection === section ? "text-white neon-text" : "text-cyan-300"}`}>
                  {section}
                </span>
                {selectedSection === section && (
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-600/20 animate-pulse"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-12 animate-slide-up">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl electric-shadow animate-glow">
                <Calendar className="h-8 w-8 text-white neon-text" />
              </div>
              <h3 className="text-3xl font-black bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent neon-text">
                Weekly Schedule
              </h3>
              <Badge className="bg-gradient-to-r from-slate-800/80 to-blue-900/80 text-cyan-300 px-4 py-2 text-sm font-bold border-cyan-400/30 electric-shadow">
                {selectedSection}
              </Badge>
            </div>
          </div>

          <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {days.map((day, index) => {
              const dayClasses = getClassesByDay(day)
              return (
                <Card
                  key={day}
                  className="group transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 sm:hover:-translate-y-4 hover:rotate-1 bg-slate-800/70 backdrop-blur-xl border border-cyan-400/20 animate-bounce-in overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg electric-shadow hover:electric-shadow neon-border"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <CardHeader className="pb-4 sm:pb-6 bg-gradient-to-br from-slate-800 via-blue-800 to-violet-900 text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <CardTitle className="flex items-center justify-center space-x-2 sm:space-x-3 text-lg sm:text-xl font-black text-white relative z-10">
                      <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-300 animate-pulse" />
                      <span className="text-cyan-200 tracking-wide neon-text">{day}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                    {dayClasses.length > 0 ? (
                      dayClasses.map((cls, clsIndex) => (
                        <div
                          key={cls.id}
                          className="group/card p-3 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-slate-700/50 bg-gradient-to-br from-slate-900/80 via-blue-900/40 to-violet-900/40 transition-all duration-500 hover:shadow-xl hover:border-cyan-400/30 hover:scale-105 hover:-rotate-1 backdrop-blur-sm electric-shadow neon-border"
                          style={{ animationDelay: `${index * 0.1 + clsIndex * 0.05}s` }}
                        >
                          <div className="flex items-start justify-between mb-2 sm:mb-4">
                            <div className="flex-1">
                              <h4 className="font-black text-cyan-200 text-sm sm:text-base mb-1 group-hover/card:text-cyan-100 transition-colors neon-text">
                                {cls.course}
                              </h4>
                            </div>
                            <Badge
                              className={`${getTypeColor(cls.type)} text-[10px] sm:text-xs font-bold border rounded-xl px-2 sm:px-3 py-0.5 sm:py-1`}
                            >
                              {cls.type}
                            </Badge>
                          </div>

                          <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                            <div className="flex items-center space-x-2 sm:space-x-3 text-slate-300 group-hover/card:text-cyan-200 transition-colors">
                              <div className="p-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg border border-cyan-400/30">
                                <Clock className="h-4 w-4 text-cyan-400" />
                              </div>
                              <span className="font-semibold">{cls.time}</span>
                            </div>
                            <div className="flex items-center space-x-2 sm:space-x-3 text-slate-300 group-hover/card:text-cyan-200 transition-colors">
                              <div className="p-1 bg-gradient-to-r from-purple-500/20 to-violet-500/20 rounded-lg border border-purple-400/30">
                                <MapPin className="h-4 w-4 text-purple-400" />
                              </div>
                              <span className="font-semibold">{cls.room}</span>
                            </div>
                            <div className="flex items-center space-x-2 sm:space-x-3 text-slate-300 group-hover/card:text-cyan-200 transition-colors">
                              <div className="p-1 bg-gradient-to-r from-lime-500/20 to-green-500/20 rounded-lg border border-lime-400/30">
                                <User className="h-4 w-4 text-lime-400" />
                              </div>
                              <span className="font-semibold">{cls.instructor}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 sm:py-16 text-slate-400">
                        <div className="p-2 sm:p-4 bg-slate-800/50 rounded-xl sm:rounded-2xl w-fit mx-auto mb-2 sm:mb-4 border border-slate-600/30">
                          <Calendar className="h-10 w-10 sm:h-16 sm:w-16 mx-auto opacity-40" />
                        </div>
                        <p className="text-sm sm:text-base font-semibold text-cyan-300">No classes scheduled</p>
                        <p className="text-xs sm:text-sm mt-1 text-slate-400">Enjoy your free day!</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        <div className="mt-10 sm:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 animate-fade-in">
          <Card className="group text-center transition-all duration-700 hover:shadow-2xl hover:-translate-y-1 sm:hover:-translate-y-2 hover:rotate-1 bg-gradient-to-br from-slate-800/80 via-blue-900/60 to-cyan-900/60 border border-cyan-400/20 rounded-2xl sm:rounded-3xl overflow-hidden electric-shadow neon-border">
            <CardContent className="pt-6 sm:pt-10 pb-6 sm:pb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex items-center justify-center space-x-2 sm:space-x-4 mb-2 sm:mb-4 relative z-10">
                <div className="p-3 sm:p-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl sm:rounded-2xl shadow-lg group-hover:scale-105 sm:group-hover:scale-110 transition-transform duration-500 electric-shadow">
                  <BookOpen className="h-8 w-8 sm:h-10 sm:w-10 text-white neon-text" />
                </div>
                <span className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent neon-text">
                  {timetableData[selectedSection].length}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-black text-cyan-300 uppercase tracking-widest">Total Classes</p>
            </CardContent>
          </Card>

          <Card className="group text-center transition-all duration-700 hover:shadow-2xl hover:-translate-y-1 sm:hover:-translate-y-2 hover:rotate-1 bg-gradient-to-br from-slate-800/80 via-purple-900/60 to-violet-900/60 border border-purple-400/20 rounded-2xl sm:rounded-3xl overflow-hidden electric-shadow neon-border">
            <CardContent className="pt-6 sm:pt-10 pb-6 sm:pb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex items-center justify-center space-x-2 sm:space-x-4 mb-2 sm:mb-4 relative z-10">
                <div className="p-3 sm:p-4 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl sm:rounded-2xl shadow-lg group-hover:scale-105 sm:group-hover:scale-110 transition-transform duration-500 electric-shadow">
                  <Users className="h-8 w-8 sm:h-10 sm:w-10 text-white neon-text" />
                </div>
                <span className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-purple-300 to-violet-300 bg-clip-text text-transparent neon-text">
                  {new Set(timetableData[selectedSection].map((cls) => cls.instructor)).size}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-black text-purple-300 uppercase tracking-widest">Instructors</p>
            </CardContent>
          </Card>

          <Card className="group text-center transition-all duration-700 hover:shadow-2xl hover:-translate-y-1 sm:hover:-translate-y-2 hover:rotate-1 bg-gradient-to-br from-slate-800/80 via-green-900/60 to-lime-900/60 border border-lime-400/20 rounded-2xl sm:rounded-3xl overflow-hidden electric-shadow neon-border">
            <CardContent className="pt-6 sm:pt-10 pb-6 sm:pb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-lime-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex items-center justify-center space-x-2 sm:space-x-4 mb-2 sm:mb-4 relative z-10">
                <div className="p-3 sm:p-4 bg-gradient-to-br from-lime-500 to-green-600 rounded-xl sm:rounded-2xl shadow-lg group-hover:scale-105 sm:group-hover:scale-110 transition-transform duration-500 electric-shadow">
                  <Building2 className="h-8 w-8 sm:h-10 sm:w-10 text-white neon-text" />
                </div>
                <span className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-lime-300 to-green-300 bg-clip-text text-transparent neon-text">
                  {new Set(timetableData[selectedSection].map((cls) => cls.room)).size}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-black text-lime-300 uppercase tracking-widest">Unique Rooms</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
