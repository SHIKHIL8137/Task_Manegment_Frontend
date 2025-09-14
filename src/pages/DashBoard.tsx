import { useEffect, useRef, useState, useCallback } from "react";
import type { DashboardProps, TaskData } from "../interfaces/data.interfaces";
import {
  ArrowLeft,
  Link,
  LockIcon,
  LogOut,
  Menu,
  RefreshCcw,
  X,
} from "lucide-react";
import Button from "../components/Button";
import TaskManagementForm from "../components/TaskManagementForm";
import LoadingSpinner from "../components/LoadingSpinner";
import Card from "../components/Card";
import TaskListItem from "../components/UrlListItem";
import { fetchTasks } from "../api/Api";
import { toast } from "sonner";
import ChangePassword from "../components/UpdatePassword";
import TaskDetailsPage from "../components/TaskDetails";

const LIMIT = 5;

const Dashboard: React.FC<DashboardProps> = ({
  user,
  onLogout,
  goToLanding,
}) => {
  const [search, setSearch] = useState<string>("");
  const [priority, setPriority] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [rotate, setRotate] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef<IntersectionObserver | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState<TaskData | null>(null);
  const handleOpenModal = (task: TaskData) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setSelectedTask(null);
    setIsModalOpen(false);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const fetchTasksAsync = async (skip = 0) => {
    try {
      setRotate(true);
      setLoading(skip === 0);
      setError("");

      const options = {
          ...(priority && { priority }),
          ...(status && { status }),
        search: search || undefined,
        skip,
        limit: LIMIT,
        sortBy: "createdAt",
        sortOrder: "desc" as "asc" | "desc",
      };
      const result = await fetchTasks(options);
      if (result.data.data.length < LIMIT) setHasMore(false);
      setTasks((prev) =>
        skip === 0 ? result.data.data : [...prev, ...result.data.data]
      );
    } catch (error: any) {
      setError("Failed to fetch tasks");
      toast.error(error?.response?.data?.message?.message);
      console.error("Failed to fetch tasks:", error);
    } finally {
      setLoading(false);
      setRotate(false);
    }
  };

  useEffect(() => {
    setTasks([]);
    setPage(0);
    setHasMore(true);
    fetchTasksAsync(0);
  }, [search, priority, status]);

  useEffect(() => {
    if (page === 0) return;
    fetchTasksAsync(page * LIMIT);
  }, [page]);

  const loaderRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading || !hasMore) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setPage((prev) => prev + 1);
          }
        },
        { threshold: 0.5 }
      );

      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );


  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-white">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={goToLanding}
            >
              <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                <Link className="w-6 h-6 text-sky-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                Task Manager
              </h1>
            </div>

            <div className="md:hidden">
              <button onClick={toggleMenu}>
                {menuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>

            <div className="hidden md:flex justify-end items-center group relative w-md pr-4">
              <span className="text-gray-700 z-10 bg-white pr-2 transform transition-transform duration-300 group-hover:-translate-x-35">
                Welcome, {user.name}
              </span>

              <div className="absolute right-4 flex items-center gap-4 opacity-0 translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
                {/* <Button variant="secondary" onClick={handleOpenModal}>
                  <LockIcon className="w-4 h-4" />
                  Reset Password
                </Button> */}
                <Button variant="secondary" onClick={onLogout}>
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            </div>
          </div>

          {menuOpen && (
            <div className="md:hidden flex flex-col gap-4 items-start pb-4 px-2">
              <span className="text-gray-700">Welcome, {user.name}</span>
              {/* <Button variant="secondary" onClick={handleOpenModal}>
                <LockIcon className="w-4 h-4" />
                Reset Password
              </Button> */}
              <Button variant="secondary" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={goToLanding}
          className="flex justify-center items-center mx-3 font-semibold bold my-3 text-sky-600 transition-all hover:text-sky-900 cursor-pointer gap-2"
        >
          <ArrowLeft size={18} /> <span> Back to Home</span>
        </button>

        <TaskManagementForm
          search={search}
          setSearch={setSearch}
          priority={priority}
          setPriority={setPriority}
          status={status}
          setStatus={setStatus}
        />

        <div className="flex justify-between items-center">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Tasks</h2>
            <p className="text-gray-600">
              Manage and track your tasks
            </p>
          </div>
          <button
            className="cursor-pointer text-sky-800 transition-all hover:text-sky-600"
            onClick={() => fetchTasksAsync(0)}
          >
            <RefreshCcw
              className={`transition-transform duration-700 ${
                rotate ? "animate-spin" : ""
              }`}
            />
          </button>
        </div>

        {error ? (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-red-600 font-medium">{error}</p>
            </div>
          </div>
        ) : loading ? (
          <div className="text-center py-12">
            <LoadingSpinner />
            <p className="mt-4 text-gray-600">Loading your tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <Card className="p-12 text-center">
            <Link className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No tasks yet
            </h3>
            <p className="text-gray-600">
              No tasks match your current filters.
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {tasks.map((task:TaskData) => (
              <TaskListItem key={task.id} task={task} onViewDetails={handleOpenModal} user={user} />
            ))}
            {hasMore && (
              <div ref={loaderRef} className="text-center py-6 text-gray-500">
                <LoadingSpinner />
              </div>
            )}
          </div>
        )}
      </main>
    {isModalOpen && selectedTask && (
        <TaskDetailsPage task={selectedTask} onBack={handleCloseModal} />
      )}
    </div>
  );
};

export default Dashboard;