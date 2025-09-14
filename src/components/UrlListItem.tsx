import { Calendar, Eye, AlertCircle, Clock, CheckCircle } from "lucide-react";
import Card from "./Card";
import type { TaskListItemProps } from "../interfaces/data.interfaces";


const TaskListItem: React.FC<TaskListItemProps> = ({ task, onViewDetails ,user}) => {
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-700',
          badge: 'bg-red-100 text-red-800'
        };
      case 'medium':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          text: 'text-yellow-700',
          badge: 'bg-yellow-100 text-yellow-800'
        };
      case 'low':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-700',
          badge: 'bg-green-100 text-green-800'
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-700',
          badge: 'bg-gray-100 text-gray-800'
        };
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-blue-600" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-orange-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const priorityColors = getPriorityColor(task.priority);
  
  const isDueSoon = () => {
    const dueDate = new Date(task.dueDate);
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3 && diffDays >= 0;
  };

  const isOverdue = () => {
    const dueDate = new Date(task.dueDate);
    const today = new Date();
    return dueDate < today && task.status !== 'completed';
  };

  return (
    <Card 
      className={`p-6 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 ${priorityColors.bg} ${priorityColors.border} border-2`}
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Header with Task ID and Priority */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded">
                {task.taskId}
              </span>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full uppercase tracking-wide ${priorityColors.badge}`}>
                {task.priority}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon(task.status)}
              <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${getStatusColor(task.status)}`}>
                {task.status.replace('-', ' ')}
              </span>
            </div>
          </div>

          {/* Title */}
          <div className="mb-2">
            <h3 className={`text-lg font-semibold ${priorityColors.text} line-clamp-1`} title={task.title}>
              {task.title}
            </h3>
          </div>

          {/* Description */}
          <div className="mb-3">
            <p className="text-gray-700 text-sm line-clamp-2" title={task.description}>
              {task.description}
            </p>
          </div>

          {/* Date Information */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Created {formatDate(task.createdAt)}</span>
            </div>
            
            <div className={`flex items-center gap-1 ${
              isOverdue() 
                ? 'text-red-600 font-medium' 
                : isDueSoon() 
                  ? 'text-orange-600 font-medium' 
                  : 'text-gray-600'
            }`}>
              <Calendar className="w-4 h-4" />
              <span>
                Due {formatDate(task.dueDate)}
                {isOverdue() && ' (Overdue)'}
                {isDueSoon() && !isOverdue() && ' (Due Soon)'}
              </span>
            </div>
          </div>
        </div>

        {/* View Details Button */}
        <div className="flex-shrink-0">
        <button
  onClick={() => onViewDetails?.(task,user)}
  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 hover:shadow-md ${priorityColors.text} ${priorityColors.badge} hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-opacity-50
    ${
      priorityColors.text.includes("red")
        ? "focus:ring-red-500"
        : priorityColors.text.includes("yellow")
        ? "focus:ring-yellow-500"
        : "focus:ring-green-500"
    }`}
>
  <Eye className="w-4 h-4" />
  View Details
</button>

        </div>
      </div>
    </Card>
  );
};

export default TaskListItem;