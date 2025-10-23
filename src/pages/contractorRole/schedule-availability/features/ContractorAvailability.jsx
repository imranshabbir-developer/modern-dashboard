import React, { useState, useEffect } from "react";

const ContractorAvailability = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2021, 8, 2)); // September 2021
  const [selectedDate, setSelectedDate] = useState(2); // September 2nd selected
  const [isSyncEnabled, setIsSyncEnabled] = useState(true);
  const [timeSlots, setTimeSlots] = useState([
    { id: 1, startTime: "10:00", endTime: "09:00" }
  ]);
  const [editingSlot, setEditingSlot] = useState(null);
  const [editingField, setEditingField] = useState(null); // 'start' or 'end'

  // Calendar data for September 2021
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Calendar data - September 2021
  const calendarData = [
    // Week 1 (Aug 30 - Sep 5)
    {
      date: 30,
      month: "Aug",
      isCurrentMonth: false,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 31,
      month: "Aug",
      isCurrentMonth: false,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 1,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 2,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: true,
      isWorkDay: true,
      isMilestone: false,
      eventDots: [
        { color: "bg-green-500" },
        { color: "bg-blue-500" },
        { color: "bg-[#0095FF]" },
      ],
    },
    {
      date: 3,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: true,
      isWorkDay: true,
      isMilestone: false,
      eventDots: [{ color: "bg-blue-500" }, { color: "bg-blue-500" }],
    },
    {
      date: 4,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 5,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    // Week 2 (Sep 6 - Sep 12)
    {
      date: 6,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 7,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 8,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 9,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 10,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 11,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 12,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    // Week 3 (Sep 13 - Sep 19)
    {
      date: 13,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 14,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 15,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 16,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 17,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 18,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 19,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    // Week 4 (Sep 20 - Sep 26)
    {
      date: 20,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 21,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 22,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 23,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: true,
      isWorkDay: true,
      isMilestone: false,
      eventDots: [{ color: "bg-blue-500" }],
    },
    {
      date: 24,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 25,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    {
      date: 26,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: false,
      isMilestone: false,
    },
    // Week 5 (Sep 27 - Oct 3)
    {
      date: 27,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 28,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 29,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 30,
      month: "Sep",
      isCurrentMonth: true,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 1,
      month: "Oct",
      isCurrentMonth: false,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
    {
      date: 2,
      month: "Oct",
      isCurrentMonth: false,
      hasEvents: false,
      isWorkDay: true,
      isMilestone: false,
    },
  ];

  const events = [
    {
      id: 1,
      time: "10:00-13:00",
      title: "Abc is schedule for 2nd September",
      description: "Start from screen 16",
      type: "work",
    },
  ];

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handleAddTimeSlot = () => {
    const newSlot = {
      id: Date.now(), // Generate unique ID
      startTime: "00:00",
      endTime: "00:00"
    };
    setTimeSlots([...timeSlots, newSlot]);
  };

  const handleRemoveTimeSlot = (id) => {
    setTimeSlots(timeSlots.filter(slot => slot.id !== id));
  };

  // Generate time options (00:00 to 23:30 in 30-minute intervals)
  const generateTimeOptions = () => {
    const times = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        times.push(timeString);
      }
    }
    return times;
  };

  const timeOptions = generateTimeOptions();

  const handleTimeClick = (slotId, field) => {
    setEditingSlot(slotId);
    setEditingField(field);
  };

  const handleTimeSelect = (newTime) => {
    if (editingSlot && editingField) {
      setTimeSlots(timeSlots.map(slot => 
        slot.id === editingSlot 
          ? { ...slot, [editingField === 'start' ? 'startTime' : 'endTime']: newTime }
          : slot
      ));
    }
    setEditingSlot(null);
    setEditingField(null);
  };

  const handleTimePickerClose = () => {
    setEditingSlot(null);
    setEditingField(null);
  };

  // Close time picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (editingSlot && !event.target.closest('.time-picker-container')) {
        handleTimePickerClose();
      }
    };

    if (editingSlot) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [editingSlot]);

  const handleGoogleCalendarSync = () => {
    // Open Google Calendar in a new tab
    window.open('https://calendar.google.com/calendar/u/0/r/settings', '_blank');
  };

  const handleOutlookSync = () => {
    // Open Outlook calendar in a new tab
    window.open('https://outlook.live.com/calendar/', '_blank');
  };

  const handleExportiCal = () => {
    // Create iCal content
    const iCalContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Your Company//Your Product//EN
BEGIN:VEVENT
UID:${Date.now()}@yourcompany.com
DTSTART:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTEND:${new Date(Date.now() + 3600000).toISOString().replace(/[-:]/g, '').split('.')[0]}Z
SUMMARY:Contractor Availability
DESCRIPTION:Exported availability schedule
END:VEVENT
END:VCALENDAR`;

    // Create blob and download
    const blob = new Blob([iCalContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `contractor-availability-${new Date().toISOString().split('T')[0]}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col lg:flex-row rounded-2xl overflow-hidden min-h-screen">
      {/* Left Panel - Calendar */}
      <div className="w-full lg:w-1/2 bg-white rounded-t-2xl lg:rounded-t-none lg:rounded-l-2xl p-4 lg:p-6 flex flex-col h-full min-h-[600px]">
        {/* Header */}
        <div className="mb-4 lg:mb-6">
          <h1 className="text-xl lg:text-xl font-medium text-secondary-500">
            My Schedule
          </h1>
        </div>
        <div className="flex flex-col items-center justify-between gap-10 bg-[#F9FAFB] rounded-2xl p-4 border border-[#2A2A2A08] flex-1 min-h-[500px]">
          {/* Month Navigation */}
          <div className="flex items-center justify-between w-full">
            <button
              onClick={handlePrevMonth}
              className="p-2 border border-[#CED3DE] hover:bg-gray-100 rounded-xl transition-colors"
            >
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <h2 className="text-base lg:text-lg font-semibold text-gray-800">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button
              onClick={handleNextMonth}
              className="p-2 border border-[#CED3DE] hover:bg-gray-100 rounded-xl transition-colors"
            >
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* Calendar Grid */}
          <div className="flex-1 w-full">
            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm xl:text-xl font-medium text-[#8F9BB3] font-poppins py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Dates */}
            <div className="grid grid-cols-7 gap-6">
              {calendarData.map((day, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    onClick={() => handleDateClick(day.date)}
                    className={`w-8 h-8 flex items-center justify-center cursor-pointer rounded-lg transition-colors ${
                      day.isCurrentMonth
                        ? selectedDate === day.date
                          ? "bg-blue-500 text-white"
                          : "hover:bg-gray-100 text-gray-800"
                        : "text-gray-300"
                    }`}
                  >
                    <span className="text-sm font-medium">{day.date}</span>
                  </div>
                  {day.isCurrentMonth && day.hasEvents && day.eventDots && (
                    <div className="flex gap-1 justify-center mt-1">
                      {day.eventDots.map((dot, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${dot.color} relative`}
                        >
                          <div className="absolute inset-0.5 bg-white rounded-full"></div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-4 lg:mt-6 flex justify-center gap-2 lg:gap-3">
            <button className="flex items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 bg-[#735BF2]/10 rounded-lg hover:bg-purple-200 transition-colors">
              <div className="w-3.5 h-3.5 rounded-full bg-[#735BF2] relative">
                <div className="absolute inset-1 bg-white rounded-full"></div>
              </div>
              <span className="text-xs text-secondary-500 font-medium">
                Has Events
              </span>
            </button>
            <button className="flex items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 bg-[#00B383]/10 rounded-lg hover:bg-green-200 transition-colors">
              <div className="w-3.5 h-3.5 rounded-full bg-[#00B383] relative">
                <div className="absolute inset-1 bg-white rounded-full"></div>
              </div>
              <span className="text-xs text-secondary-500 font-medium">
                Work Days
              </span>
            </button>
            <button className="flex items-center gap-1 lg:gap-2 px-2 lg:px-4 py-1.5 lg:py-2 bg-[#0095FF]/10 rounded-lg hover:bg-blue-200 transition-colors">
              <div className="w-3.5 h-3.5 rounded-full bg-[#0095FF] relative">
                <div className="absolute inset-1 bg-white rounded-full"></div>
              </div>
              <span className="text-xs text-secondary-500 font-medium">
                Milestones
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel - Calendar Sync & Time Slots */}
      <div className="w-full lg:w-1/2 bg-white rounded-b-2xl lg:rounded-b-none lg:rounded-r-2xl p-4 lg:p-6 flex flex-col gap-6 h-full min-h-[600px]">
        {/* Global Toggle */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Mark and sync available hours with calendar integration
          </span>
          <button
            onClick={() => setIsSyncEnabled(!isSyncEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isSyncEnabled ? "bg-blue-600" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isSyncEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Google/Outlook/iCal Sync Section */}
        <div className="bg-gray-50 rounded-xl p-6 space-y-5 flex-1">
          <h3 className="text-xl font-semibold text-gray-900">
            Google/Outlook/iCal Sync
          </h3>
          
          <div className="space-y-4">
            {/* Sync with Google Calendar */}
            <button 
              onClick={handleGoogleCalendarSync}
              className="w-full bg-white border border-gray-200 rounded-3xl p-5 flex items-center gap-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.0623 11.46C16.9048 11.46 16.7538 11.5225 16.6424 11.6339C16.5311 11.7452 16.4685 11.8962 16.4685 12.0537V14.0814C16.4685 14.5593 16.2787 15.0176 15.9407 15.3556C15.6028 15.6935 15.1444 15.8834 14.6665 15.8834H4.33523C3.85731 15.8834 3.39895 15.6935 3.06101 15.3556C2.72306 15.0176 2.5332 14.5593 2.5332 14.0814V12.0537C2.5332 11.8962 2.47065 11.7452 2.3593 11.6339C2.24795 11.5225 2.09693 11.46 1.93945 11.46C1.78198 11.46 1.63096 11.5225 1.51961 11.6339C1.40826 11.7452 1.3457 11.8962 1.3457 12.0537V14.0814C1.34649 14.874 1.66171 15.6339 2.22218 16.1944C2.78266 16.7549 3.5426 17.0701 4.33523 17.0709H14.6665C15.4591 17.0701 16.2191 16.7549 16.7795 16.1944C17.34 15.6339 17.6552 14.874 17.656 14.0814V12.0537C17.656 11.8962 17.5935 11.7452 17.4821 11.6339C17.3708 11.5225 17.2197 11.46 17.0623 11.46Z" fill="#6B7280"/>
<path d="M6.53281 6.32362L8.90781 3.94862V12.7658C8.90781 12.9233 8.97037 13.0743 9.08172 13.1857C9.19307 13.297 9.34409 13.3596 9.50156 13.3596C9.65903 13.3596 9.81006 13.297 9.92141 13.1857C10.0328 13.0743 10.0953 12.9233 10.0953 12.7658V3.95753L12.4703 6.33253C12.5255 6.38769 12.591 6.43145 12.663 6.46131C12.7351 6.49116 12.8124 6.50653 12.8904 6.50653C12.9684 6.50653 13.0457 6.49116 13.1177 6.46131C13.1898 6.43145 13.2553 6.38769 13.3105 6.33253C13.3656 6.27736 13.4094 6.21187 13.4392 6.13979C13.4691 6.06772 13.4845 5.99047 13.4845 5.91245C13.4845 5.83443 13.4691 5.75718 13.4392 5.6851C13.4094 5.61303 13.3656 5.54754 13.3105 5.49237L9.92312 2.10503C9.84059 2.02497 9.73806 1.96857 9.62625 1.94175C9.53015 1.92406 9.43122 1.92965 9.33773 1.95806C9.24424 1.98647 9.15891 2.03686 9.08891 2.10503L5.70156 5.48346C5.6073 5.59689 5.55862 5.74134 5.56501 5.88868C5.5714 6.03603 5.6324 6.17572 5.73613 6.28056C5.83986 6.3854 5.97889 6.44789 6.12616 6.45585C6.27343 6.46381 6.41839 6.41667 6.53281 6.32362Z" fill="#6B7280"/>
</svg>

              </div>
              <span className="text-base font-medium text-gray-900">Sync with Google Calendar</span>
            </button>

            {/* Sync with Outlook */}
            <button 
              onClick={handleOutlookSync}
              className="w-full bg-white border border-gray-200 rounded-3xl p-5 flex items-center gap-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.0623 11.46C16.9048 11.46 16.7538 11.5225 16.6424 11.6339C16.5311 11.7452 16.4685 11.8962 16.4685 12.0537V14.0814C16.4685 14.5593 16.2787 15.0176 15.9407 15.3556C15.6028 15.6935 15.1444 15.8834 14.6665 15.8834H4.33523C3.85731 15.8834 3.39895 15.6935 3.06101 15.3556C2.72306 15.0176 2.5332 14.5593 2.5332 14.0814V12.0537C2.5332 11.8962 2.47065 11.7452 2.3593 11.6339C2.24795 11.5225 2.09693 11.46 1.93945 11.46C1.78198 11.46 1.63096 11.5225 1.51961 11.6339C1.40826 11.7452 1.3457 11.8962 1.3457 12.0537V14.0814C1.34649 14.874 1.66171 15.6339 2.22218 16.1944C2.78266 16.7549 3.5426 17.0701 4.33523 17.0709H14.6665C15.4591 17.0701 16.2191 16.7549 16.7795 16.1944C17.34 15.6339 17.6552 14.874 17.656 14.0814V12.0537C17.656 11.8962 17.5935 11.7452 17.4821 11.6339C17.3708 11.5225 17.2197 11.46 17.0623 11.46Z" fill="#6B7280"/>
<path d="M6.53281 6.32362L8.90781 3.94862V12.7658C8.90781 12.9233 8.97037 13.0743 9.08172 13.1857C9.19307 13.297 9.34409 13.3596 9.50156 13.3596C9.65903 13.3596 9.81006 13.297 9.92141 13.1857C10.0328 13.0743 10.0953 12.9233 10.0953 12.7658V3.95753L12.4703 6.33253C12.5255 6.38769 12.591 6.43145 12.663 6.46131C12.7351 6.49116 12.8124 6.50653 12.8904 6.50653C12.9684 6.50653 13.0457 6.49116 13.1177 6.46131C13.1898 6.43145 13.2553 6.38769 13.3105 6.33253C13.3656 6.27736 13.4094 6.21187 13.4392 6.13979C13.4691 6.06772 13.4845 5.99047 13.4845 5.91245C13.4845 5.83443 13.4691 5.75718 13.4392 5.6851C13.4094 5.61303 13.3656 5.54754 13.3105 5.49237L9.92312 2.10503C9.84059 2.02497 9.73806 1.96857 9.62625 1.94175C9.53015 1.92406 9.43122 1.92965 9.33773 1.95806C9.24424 1.98647 9.15891 2.03686 9.08891 2.10503L5.70156 5.48346C5.6073 5.59689 5.55862 5.74134 5.56501 5.88868C5.5714 6.03603 5.6324 6.17572 5.73613 6.28056C5.83986 6.3854 5.97889 6.44789 6.12616 6.45585C6.27343 6.46381 6.41839 6.41667 6.53281 6.32362Z" fill="#6B7280"/>
</svg>

              </div>
              <span className="text-base font-medium text-gray-900">Sync with Outlook</span>
            </button>

            {/* Export as iCal */}
            <button 
              onClick={handleExportiCal}
              className="w-full bg-white border border-gray-200 rounded-3xl p-5 flex items-center gap-4 hover:bg-gray-50 transition-colors"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.0623 7.54004C16.9048 7.54004 16.7538 7.47748 16.6424 7.36613C16.5311 7.25478 16.4685 7.10376 16.4685 6.94629V4.91863C16.4685 4.4407 16.2787 3.98235 15.9407 3.6444C15.6028 3.30646 15.1444 3.1166 14.6665 3.1166H4.33523C3.85731 3.1166 3.39895 3.30646 3.06101 3.6444C2.72306 3.98235 2.5332 4.4407 2.5332 4.91863V6.94629C2.5332 7.10376 2.47065 7.25478 2.3593 7.36613C2.24795 7.47748 2.09693 7.54004 1.93945 7.54004C1.78198 7.54004 1.63096 7.47748 1.51961 7.36613C1.40826 7.25478 1.3457 7.10376 1.3457 6.94629V4.91863C1.34649 4.126 1.66171 3.36606 2.22218 2.80558C2.78266 2.24511 3.5426 1.92989 4.33523 1.9291H14.6665C15.4591 1.92989 16.2191 2.24511 16.7795 2.80558C17.34 3.36606 17.6552 4.126 17.656 4.91863V6.94629C17.656 7.10376 17.5935 7.25478 17.4821 7.36613C17.3708 7.47748 17.2197 7.54004 17.0623 7.54004Z" fill="#6B7280"/>
<path d="M6.53281 12.6764L8.90781 15.0514V6.23419C8.90781 6.07672 8.97037 5.9257 9.08172 5.81435C9.19307 5.703 9.34409 5.64044 9.50156 5.64044C9.65903 5.64044 9.81006 5.703 9.92141 5.81435C10.0328 5.9257 10.0953 6.07672 10.0953 6.23419V15.0425L12.4703 12.6675C12.5255 12.6123 12.591 12.5685 12.663 12.5387C12.7351 12.5088 12.8124 12.4935 12.8904 12.4935C12.9684 12.4935 13.0457 12.5088 13.1177 12.5387C13.1898 12.5685 13.2553 12.6123 13.3105 12.6675C13.3656 12.7226 13.4094 12.7881 13.4392 12.8602C13.4691 12.9323 13.4845 13.0095 13.4845 13.0876C13.4845 13.1656 13.4691 13.2428 13.4392 13.3149C13.4094 13.387 13.3656 13.4525 13.3105 13.5076L9.92312 16.895C9.84059 16.975 9.73806 17.0314 9.62625 17.0583C9.53015 17.0759 9.43122 17.0703 9.33773 17.0419C9.24424 17.0135 9.15891 16.9631 9.08891 16.895L5.70156 13.5165C5.6073 13.4031 5.55862 13.2587 5.56501 13.1113C5.5714 12.964 5.6324 12.8243 5.73613 12.7194C5.83986 12.6146 5.97889 12.5521 6.12616 12.5442C6.27343 12.5362 6.41839 12.5833 6.53281 12.6764Z" fill="#6B7280"/>
</svg>



              </div>
              <span className="text-base font-medium text-gray-900">Export as iCal (.ics)</span>
            </button>
          </div>
        </div>

        {/* Time Slots Section */}
        <div className="bg-gray-50 rounded-xl p-6 space-y-6 flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Time Slots
            </h3>
            <button 
              onClick={handleAddTimeSlot}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors text-sm"
            >
              Add Slot
            </button>
          </div>

          {/* Dynamic Time Slot Fields */}
          <div className="space-y-3">
            {timeSlots.map((slot) => (
              <div key={slot.id} className="time-picker-container bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3 relative">
                <div className="w-5 h-5 flex items-center justify-center">
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1 flex items-center gap-2">
                  <button
                    onClick={() => handleTimeClick(slot.id, 'start')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                  >
                    {slot.startTime}
                  </button>
                  <span className="text-gray-400">-</span>
                  <button
                    onClick={() => handleTimeClick(slot.id, 'end')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                  >
                    {slot.endTime}
                  </button>
                </div>
                <button 
                  onClick={() => handleRemoveTimeSlot(slot.id)}
                  className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Time Picker Dropdown */}
                {editingSlot === slot.id && editingField && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                    <div className="p-2">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">
                          Select {editingField === 'start' ? 'Start' : 'End'} Time
                        </span>
                        <button
                          onClick={handleTimePickerClose}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {timeOptions.map((time) => (
                          <button
                            key={time}
                            onClick={() => handleTimeSelect(time)}
                            className={`text-xs px-2 py-1 rounded hover:bg-blue-50 transition-colors ${
                              (editingField === 'start' ? slot.startTime : slot.endTime) === time
                                ? 'bg-blue-100 text-blue-700 font-medium'
                                : 'text-gray-700'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors text-sm flex-1">
              Black Day
            </button>
            <button className="bg-white border border-blue-300 text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm flex-1">
              Mark holiday
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractorAvailability;
