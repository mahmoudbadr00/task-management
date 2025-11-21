// import { getDateString } from "@/utils/dateUtils";
// import Button from "./ui/Button";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { useState } from "react";
// import { DatePickerProps } from "@/interfaces/types";

// export const DatePicker = ({ selectedDate, onDateChange, onClose }: DatePickerProps) => {
//   const [viewDate, setViewDate] = useState(new Date(selectedDate));
//   const year = viewDate.getFullYear();
//   const month = viewDate.getMonth();
  
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const firstDay = new Date(year, month, 1).getDay();
  
//   const days = [];
//   for (let i = 0; i < firstDay; i++) {
//     days.push(null);
//   }
//   for (let i = 1; i <= daysInMonth; i++) {
//     days.push(i);
//   }
  
//   const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
//     'July', 'August', 'September', 'October', 'November', 'December'];
  
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <div className="bg-white rounded-lg p-6 w-96 shadow-xl">
//         <div className="flex justify-between items-center mb-4">
//           <button onClick={() => setViewDate(new Date(year, month - 1))}>
//             <ChevronLeft className="w-5 h-5" />
//           </button>
//           <h3 className="text-lg font-semibold">{monthNames[month]} {year}</h3>
//           <button onClick={() => setViewDate(new Date(year, month + 1))}>
//             <ChevronRight className="w-5 h-5" />
//           </button>
//         </div>
        
//         <div className="grid grid-cols-7 gap-2 mb-4">
//           {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
//             <div key={d} className="text-center text-sm font-medium text-gray-600">{d}</div>
//           ))}
//           {days.map((day, i) => {
//             if (!day) return <div key={i} />;
//             const date = new Date(year, month, day);
//             const isSelected = getDateString(date) === getDateString(selectedDate);
//             return (
//               <button
//                 key={i}
//                 onClick={() => {
//                   onDateChange(date);
//                   onClose();
//                 }}
//                 className={`p-2 text-sm rounded-md ${
//                   isSelected ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'
//                 }`}
//               >
//                 {day}
//               </button>
//             );
//           })}
//         </div>
        
//         <div className="flex justify-end">
//           <Button onClick={onClose} variant="secondary">Close</Button>
//         </div>
//       </div>
//     </div>
//   );
// };


import { getDateString } from "@/utils/dateUtils";
import Button from "./ui/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { DatePickerProps } from "@/interfaces/types";

export const DatePicker = ({ selectedDate, onDateChange, onClose }: DatePickerProps) => {
  const [viewDate, setViewDate] = useState(new Date(selectedDate));
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];

  const goToToday = () => {
    const today = new Date();
    onDateChange(today);
    setViewDate(today);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 shadow-xl">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => setViewDate(new Date(year, month - 1))}>
            <ChevronLeft className="w-5 h-5" />
          </button>

          <h3 className="text-lg font-semibold">{monthNames[month]} {year}</h3>

          <button onClick={() => setViewDate(new Date(year, month + 1))}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* TODAY BUTTON */}
        <div className="mb-4 flex justify-center">
          <button
            onClick={goToToday}
            className="px-4 py-1 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
          >
            Today
          </button>
        </div>

        {/* DAYS GRID */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
            <div key={d} className="text-center text-sm font-medium text-gray-600">{d}</div>
          ))}

          {days.map((day, i) => {
            if (!day) return <div key={i} />;

            const date = new Date(year, month, day);
            const isSelected = getDateString(date) === getDateString(selectedDate);

            return (
              <button
                key={i}
                onClick={() => {
                  onDateChange(date);
                  onClose();
                }}
                className={`p-2 text-sm rounded-md ${
                  isSelected ? "bg-blue-600 text-white" : "hover:bg-gray-100"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* CLOSE BUTTON */}
        <div className="flex justify-end">
          <Button onClick={onClose} variant="secondary">Close</Button>
        </div>
      </div>
    </div>
  );
};
