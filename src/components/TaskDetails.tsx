import { 
  Calendar, 
  AlertCircle, 
  Clock, 
  CheckCircle, 
  Plus, 
  Edit3, 
  FileText, 
  User, 
  Mail,
  Download,
  X,
  Save,
  ArrowLeft
} from "lucide-react";
import { useEffect, useState } from "react";
import Card from "./Card";
import type { TaskData,SubmissionData } from "../interfaces/data.interfaces";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store/store";
import { fetchSubmissions, createSubmission } from "../api/Api";
import { toast } from "sonner";
import {onEditSubmission} from '../api/Api'

interface TaskDetailsPageProps {
  task: TaskData;
  onBack?: () => void;
}

const TaskDetailsPage: React.FC<TaskDetailsPageProps> = ({
  task,
  onBack,
}) => {
  const [submissions,setSubmissions] = useState<SubmissionData[]>([])
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [editingSubmission, setEditingSubmission] = useState<string | null>(null);
  const [submissionDescription, setSubmissionDescription] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);
    const { user } = useSelector(
      (state: RootState) => state.user
    );
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  const fetchSubmistion = async(id:string)=>{
    try {
      const response = await fetchSubmissions({taskId:id});
      setSubmissions(response.data.responseDto);
    } catch (error:any) {
      toast.error(error.response.data.message)
    }
  }

  useEffect(()=>{
    fetchSubmistion(task.id)
  },[])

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
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'pending':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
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


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      const validTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      const maxSizeInBytes = 5 * 1024 * 1024;

      if (!validTypes.includes(file.type)) {
        toast.error("Only PDF and DOC/DOCX files are allowed");
        return;
      }

      if (file.size > maxSizeInBytes) {
        toast.error("File size must be less than 5MB");
        return;
      }
      setSelectedFiles(file);
    }
  };

  const handleSubmissionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionDescription.trim()) return;

    setIsLoading(true);
    try {
      if (editingSubmission) {
       const response =  await onEditSubmission({
          description: submissionDescription,
          documents: selectedFiles
        });
      } else {
        const response = await createSubmission({
          taskId: task.taskId,
          description: submissionDescription,
          documents: selectedFiles
        });
      }
      
      setSubmissionDescription("");
      setSelectedFiles([]);
      setShowSubmissionForm(false);
      setEditingSubmission(null);
    } catch (error) {
      console.error('Error submitting:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const startEdit = (submission: SubmissionData) => {
    setSubmissionDescription(submission.description);
    setEditingSubmission(submission.submissionId);
    setShowSubmissionForm(true);
  };

  const cancelEdit = () => {
    setSubmissionDescription("");
    setSelectedFiles([]);
    setShowSubmissionForm(false);
    setEditingSubmission(null);
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
        <div className="fixed inset-0  bg-transparent backdrop-blur flex items-center justify-center z-50 p-4">
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Task Details</h1>
      </div>

      {/* Task Details Card */}
      <Card className={`p-6 ${priorityColors.bg} ${priorityColors.border} border-2`}>
        <div className="space-y-4">
          {/* Header with Task ID, Priority, and Status */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono text-gray-600 bg-gray-100 px-3 py-1 rounded">
                {task.taskId}
              </span>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide ${priorityColors.badge}`}>
                {task.priority} Priority
              </span>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon(task.status)}
              <span className={`text-sm font-medium px-3 py-1 rounded-full capitalize ${getStatusColor(task.status)}`}>
                {task.status.replace('-', ' ')}
              </span>
            </div>
          </div>

          {/* Title */}
          <h2 className={`text-xl font-bold ${priorityColors.text}`}>
            {task.title}
          </h2>

          {/* Description */}
          <div className="bg-white p-4 rounded-lg border">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{task.description}</p>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Created: {formatDate(task.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Due: {formatDate(task.dueDate)}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Submissions Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Submissions</h2>
          {submissions.length === 0 && !showSubmissionForm && (
            <button
              onClick={() => setShowSubmissionForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Submission
            </button>
          )}
        </div>

        {/* Submission Form */}
        {showSubmissionForm && (
          <Card className="p-6 border-2 border-blue-200 bg-blue-50">
            <form onSubmit={handleSubmissionSubmit} className="space-y-4">
              <h3 className="text-lg font-semibold text-blue-800">
                {editingSubmission ? 'Edit Submission' : 'Create New Submission'}
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={submissionDescription}
                  onChange={(e) => setSubmissionDescription(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={4}
                  placeholder="Describe your submission..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Documents (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    multiple
                    className="w-full"
                    accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Supported formats: PDF, DOC, DOCX
                  </p>
                </div>
                
                {/* Selected Files */}
                {selectedFiles.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {selectedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-white p-2 rounded border">
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={isLoading || !submissionDescription.trim()}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  {isLoading ? 'Saving...' : editingSubmission ? 'Update Submission' : 'Create Submission'}
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </Card>
        )}

        {/* Submissions List */}
        {submissions.length === 0 && !showSubmissionForm ? (
          <Card className="p-8 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions yet</h3>
            <p className="text-gray-500 mb-4">Be the first to submit your work for this task.</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <Card key={submission.submissionId} className="p-6">
                <div className="space-y-4">
                  {/* Submission Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="font-medium text-gray-900">{submission.userId.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Mail className="w-3 h-3" />
                        <span>{submission.userId.email}</span>
                      </div>
                      {submission.isVerified && (
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                          Verified
                        </span>
                      )}
                    </div>
                    
                    {submission.userId.userId === user?.id && !showSubmissionForm && (
                      <button
                        onClick={() => startEdit(submission)}
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm"
                      >
                        <Edit3 className="w-3 h-3" />
                        Edit
                      </button>
                    )}
                  </div>

                  {/* Description */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700">{submission.description}</p>
                  </div>

                  {/* Documents */}
                  {submission.documents && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Documents</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        (
                          <div className="flex items-center gap-2 p-2 bg-white border rounded">
                            <FileText className="w-4 h-4 text-gray-500 flex-shrink-0" />
                            <span className="text-sm text-gray-700 truncate flex-1">{submission.documents}</span>
                            <button className="text-blue-600 hover:text-blue-800">
                              <Download className="w-4 h-4" />
                            </button>
                          </div>
                      </div>
                    </div>
                  )}

                  {/* Dates */}
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Submitted: {formatDate(submission.createdAt)}</span>
                    </div>
                    {submission.updatedAt !== submission.createdAt && (
                      <div className="flex items-center gap-1">
                        <Edit3 className="w-3 h-3" />
                        <span>Updated: {formatDate(submission.updatedAt)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default TaskDetailsPage;