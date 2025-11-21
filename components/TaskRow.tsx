import { Member, Project, Status, Task, TaskRowProps } from "@/interfaces/types";
import { RichTextEditor } from "./ui/RichTextEditor";
import { Select } from "./ui/Select";
import { Edit2, Save, Trash2, X } from "lucide-react";
import { Input } from "./ui/Input";
import { useState, useEffect } from "react";

export const TaskRow: React.FC<TaskRowProps> = ({ task, mode, onSave, onDiscard, onEdit, onDelete, date }) => {
  const emptyForm = {
    member: '' as Member,
    project: '' as Project,
    branch: '',
    task: '',
    status: '' as Status,
    note: '',
    date
  };

  const [formData, setFormData] = useState<Omit<Task, 'id' | 'created_at' | 'updated_at'>>(task
    ? {
        member: task.member,
        project: task.project,
        branch: task.branch,
        task: task.task,
        status: task.status,
        note: task.note,
        date: task.date
      }
    : emptyForm
  );
  
  useEffect(() => {
    if (mode === 'create') {
      setFormData({ ...emptyForm, date });
    } else if (task) {
      setFormData({
        member: task.member,
        project: task.project,
        branch: task.branch,
        task: task.task,
        status: task.status,
        note: task.note,
        date: task.date
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task?.id, mode, date]);

  const isEditable = mode === 'edit' || mode === 'create';
  
  const handleSave = () => {
    if (!formData.member || !formData.project || !formData.branch || !formData.task || !formData.status) {
      alert('Please fill all required fields');
      return;
    }
    onSave({
      ...formData,
      member: formData.member as Member,
      project: formData.project as Project,
      status: formData.status as Status,
      date: formData.date
    });
  };

  const getStatusColor = (status: Status) => {
    const colors = {
      'Done': 'bg-green-100 text-green-800 border-green-200',
      'To do': 'bg-blue-100 text-blue-800 border-blue-200',
      'To test': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Has issue': 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };
  
  return (
    <tr className={`border-b transition-all duration-200 ${isEditable ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
      <td className="p-3">
        <Select
          value={formData.member}
          onChange={(v: string) => setFormData({ ...formData, member: v as Member })}
          options={['Me', 'Emad', 'Mazen', 'Salah']}
          disabled={!isEditable}
        />
      </td>
      <td className="p-3">
        <Select
          value={formData.project}
          onChange={(v: string) => setFormData({ ...formData, project: v as Project })}
          options={['Dija admin', 'Dija supplier', 'Dija website', 'Klarito']}
          disabled={!isEditable}
        />
      </td>
      <td className="p-3">
        <Input
          value={formData.branch}
          onChange={(v: string) => setFormData({ ...formData, branch: v })}
          disabled={!isEditable}
          placeholder="Branch name"
        />
      </td>
      <td className="p-3">
        <Input
          value={formData.task}
          onChange={(v: string) => setFormData({ ...formData, task: v })}
          disabled={!isEditable}
          placeholder="Task description"
        />
      </td>
      <td className="p-3">
        {isEditable ? (
          <Select
            value={formData.status}
            onChange={(v: string) => setFormData({ ...formData, status: v as Status})}
            options={['To test', 'Has issue', 'To do', 'Done']}
            disabled={!isEditable}
          />
        ) : (
          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(formData.status)}`}>
            {formData.status}
          </span>
        )}
      </td>
      <td className="p-3">
        <RichTextEditor
          value={formData.note}
          onChange={(v: string) => setFormData({ ...formData, note: v })}
          disabled={!isEditable}
        />
      </td>
      <td className="p-3">
        <div className="flex gap-2 justify-center">
          {mode === 'view' ? (
            <>
              <button onClick={() => task && onEdit && onEdit(task)} className="p-2 hover:bg-blue-100 rounded-lg transition-colors">
                <Edit2 className="w-4 h-4 text-blue-600" />
              </button>
              <button onClick={() => task && onDelete && onDelete(task)} className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </>
          ) : (
            <>
              <button onClick={handleSave} className="p-2 hover:bg-green-100 rounded-lg transition-colors">
                <Save className="w-4 h-4 text-green-600" />
              </button>
              <button onClick={onDiscard} className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                <X className="w-4 h-4 text-red-600" />
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
};
