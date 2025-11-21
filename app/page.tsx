"use client";
import { useState, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Plus, Loader2 } from 'lucide-react';
import { Task } from '@/interfaces/types';
import { formatDate, getDateString, isToday } from '@/utils/dateUtils';
import { firebaseService } from '@/services/firebaseService';
import Button from '@/components/ui/Button';
import { TaskRow } from '@/components/TaskRow';
import { DatePicker } from '@/components/DatePicker';
import { ConfirmDialog } from '@/components/ConfirmDialog';

export default function TaskManagementSystem() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [creatingNew, setCreatingNew] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<Task | null>(null);
  
  useEffect(() => {
    loadTasks();
  }, [currentDate]);
  
  const loadTasks = async () => {
    setLoading(true);
    try {
      const dateStr = getDateString(currentDate);
      const data = await firebaseService.getTasks(dateStr);
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleNextDay = () => {
    const next = new Date(currentDate);
    next.setDate(next.getDate() + 1);
    setCurrentDate(next);
  };
  
  const handlePrevDay = () => {
    const prev = new Date(currentDate);
    prev.setDate(prev.getDate() - 1);
    setCurrentDate(prev);
  };
  
  const handleCreateTask = async (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      await firebaseService.createTask(taskData);
      setCreatingNew(false);
      await loadTasks();
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Failed to create task');
    }
  };
  
  const handleUpdateTask = async (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    if (!editingTaskId) return;
    try {
      const payload = { ...taskData, date: getDateString(currentDate) };
      await firebaseService.updateTask(editingTaskId, payload);
      setEditingTaskId(null);
      await loadTasks();
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task');
    }
  };
  
  const handleDeleteTask = async (task: Task) => {
    try {
      await firebaseService.deleteTask(task.id);
      setDeleteConfirm(null);
      await loadTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task');
    }
  };
  
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center bg-linear-to-r from-blue-600 to-blue-800 bg-clip-text">
            {formatDate(currentDate)}
          </h1>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Button onClick={handlePrevDay} variant="secondary">
              <ChevronLeft className="w-5 h-5" />
              Previous Day
            </Button>
            
            <Button onClick={() => setShowDatePicker(true)} variant="secondary">
              <Calendar className="w-5 h-5" />
              Choose Date
            </Button>
            
            <Button onClick={handleNextDay} disabled={isToday(currentDate)} variant="secondary">
              Next Day
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {/* Task Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-linear-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200 sticky top-0">
                  <tr>
                    <th className="p-4 text-left font-semibold text-gray-700">Member</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Project</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Branch</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Task</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Status</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Note</th>
                    <th className="p-4 text-center font-semibold text-gray-700">
                      <Button
                        onClick={() => { setCreatingNew(true); setEditingTaskId(null); }}
                        variant="primary"
                        disabled={creatingNew}
                        className="text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        Add New
                      </Button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {creatingNew && (
                    <TaskRow
                      key="create-new"
                      mode="create"
                      date={getDateString(currentDate)}
                      onSave={handleCreateTask}
                      onDiscard={() => setCreatingNew(false)}
                    />
                  )}
                  
                  {/* الحل: عرض كل المهام في مكانها الصحيح */}
                  {tasks.map(task => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      mode={editingTaskId === task.id ? 'edit' : 'view'}
                      date={getDateString(currentDate)}
                      onSave={handleUpdateTask}
                      onDiscard={() => setEditingTaskId(null)}
                      onEdit={(t: Task) => { setEditingTaskId(t.id); setCreatingNew(false); }}
                      onDelete={(t: Task) => setDeleteConfirm(t)}
                    />
                  ))}
                  
                  {!creatingNew && tasks.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-12 text-center">
                        <div className="text-gray-400">
                          <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p className="text-lg font-medium">No tasks for this date</p>
                          <p className="text-sm mt-2">Click &quot;Add New&quot; to create your first task</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      
      {showDatePicker && (
        <DatePicker
          selectedDate={currentDate}
          onDateChange={setCurrentDate}
          onClose={() => setShowDatePicker(false)}
        />
      )}
      
      {deleteConfirm && (
        <ConfirmDialog
          message="Are you sure you want to delete this task? This action cannot be undone."
          onConfirm={() => handleDeleteTask(deleteConfirm)}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
}
