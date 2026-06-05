import { Link } from "react-router-dom";
import { FiPlus, FiEye, FiTrash2, FiPauseCircle, FiPlayCircle, FiCopy, FiBarChart2 } from "react-icons/fi";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  useGetSurveysQuery,
  useDeleteSurveyMutation,
  usePublishSurveyMutation,
  useCloseSurveyMutation
} from "../services/api";

function Dashboard() {
  const { data: surveys, isLoading, refetch } = useGetSurveysQuery();
  const [deleteSurvey] = useDeleteSurveyMutation();
  const [publishSurvey] = usePublishSurveyMutation();
  const [closeSurvey] = useCloseSurveyMutation();
  const [copiedId, setCopiedId] = useState(null);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this survey?")) {
      try {
        await deleteSurvey(id).unwrap();
        toast.success("Survey deleted successfully");
        refetch();
      } catch {
        toast.error("Failed to delete survey");
      }
    }
  };

  const handlePublish = async (id) => {
    try {
      const result = await publishSurvey(id).unwrap();
      toast.success("Survey published!");
      if (result.shareLink) {
        navigator.clipboard.writeText(result.shareLink);
        toast.success("Share link copied to clipboard");
      }
      refetch();
    } catch {
      toast.error("Failed to publish survey");
    }
  };

  const handleClose = async (id) => {
    try {
      await closeSurvey(id).unwrap();
      toast.success("Survey closed");
      refetch();
    } catch {
      toast.error("Failed to close survey");
    }
  };

  const copyShareLink = (shareLink) => {
    const url = `${window.location.origin}/survey/${shareLink}`;
    navigator.clipboard.writeText(url);
    setCopiedId(shareLink);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Surveys</h1>
          <p className="text-gray-600 mt-1">Manage and track your surveys</p>
        </div>
        <Link to="/surveys/new" className="btn-primary gap-2">
          <FiPlus className="w-4 h-4" />
          New Survey
        </Link>
      </div>

      {!surveys || surveys.length === 0 ? (
        <div className="card p-12 text-center">
          <FiBarChart2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No surveys yet</h3>
          <p className="text-gray-600 mb-6">Create your first survey to start collecting feedback</p>
          <Link to="/surveys/new" className="btn-primary gap-2">
            <FiPlus className="w-4 h-4" />
            Create Survey
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {surveys.map((survey) => (
            <div key={survey._id} className="card p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{survey.title}</h3>
                    <span
                      className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                        survey.status === "active"
                          ? "bg-green-100 text-green-700"
                          : survey.status === "closed"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {survey.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{survey.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{survey.questions.length} questions</span>
                    <span>{survey.responses?.length || 0} responses</span>
                    <span>{new Date(survey.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {survey.isPublished && survey.shareLink && (
                    <button
                      onClick={() => copyShareLink(survey.shareLink)}
                      className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
                      title="Copy share link"
                    >
                      <FiCopy className="w-4 h-4" />
                    </button>
                  )}

                  <Link
                    to={`/surveys/${survey._id}`}
                    className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
                    title="View details"
                  >
                    <FiEye className="w-4 h-4" />
                  </Link>

                  {survey.status === "draft" && (
                    <button
                      onClick={() => handlePublish(survey._id)}
                      className="p-2 hover:bg-green-50 rounded-lg text-green-600"
                      title="Publish"
                    >
                      <FiPlayCircle className="w-4 h-4" />
                    </button>
                  )}

                  {survey.status === "active" && (
                    <button
                      onClick={() => handleClose(survey._id)}
                      className="p-2 hover:bg-yellow-50 rounded-lg text-yellow-600"
                      title="Close"
                    >
                      <FiPauseCircle className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(survey._id)}
                    className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                    title="Delete"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
