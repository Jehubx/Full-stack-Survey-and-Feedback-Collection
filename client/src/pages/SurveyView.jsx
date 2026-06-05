import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCopy, FiPlayCircle, FiPauseCircle, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";
import {
  useGetSurveyQuery,
  useGetAnalyticsQuery,
  usePublishSurveyMutation,
  useCloseSurveyMutation,
  useDeleteSurveyMutation
} from "../services/api";

function SurveyView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: survey, isLoading } = useGetSurveyQuery(id);
  const { data: analytics } = useGetAnalyticsQuery(id);
  const [publishSurvey] = usePublishSurveyMutation();
  const [closeSurvey] = useCloseSurveyMutation();
  const [deleteSurvey] = useDeleteSurveyMutation();

  const handlePublish = async () => {
    try {
      const result = await publishSurvey(id).unwrap();
      toast.success("Survey published!");
      if (result.shareLink) {
        navigator.clipboard.writeText(result.shareLink);
        toast.success("Share link copied to clipboard");
      }
    } catch {
      toast.error("Failed to publish survey");
    }
  };

  const handleClose = async () => {
    try {
      await closeSurvey(id).unwrap();
      toast.success("Survey closed");
    } catch {
      toast.error("Failed to close survey");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this survey?")) {
      try {
        await deleteSurvey(id).unwrap();
        toast.success("Survey deleted");
        navigate("/surveys");
      } catch {
        toast.error("Failed to delete survey");
      }
    }
  };

  const copyShareLink = () => {
    if (survey?.shareLink) {
      const url = `${window.location.origin}/survey/${survey.shareLink}`;
      navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Survey Not Found</h2>
        <button onClick={() => navigate("/surveys")} className="btn-primary">
          Back to Surveys
        </button>
      </div>
    );
  }

  const questionTypeLabels = {
    text: "Text",
    rating: "Rating (1-5)",
    "multiple-choice": "Multiple Choice",
    "yes-no": "Yes/No"
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate("/surveys")}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <FiArrowLeft className="w-4 h-4" />
        Back to Surveys
      </button>

      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">{survey.title}</h1>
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
          <p className="text-gray-600">{survey.description}</p>
        </div>

        <div className="flex items-center gap-2">
          {survey.status === "draft" && (
            <button onClick={handlePublish} className="btn-primary gap-2">
              <FiPlayCircle className="w-4 h-4" />
              Publish
            </button>
          )}
          {survey.status === "active" && (
            <button onClick={handleClose} className="btn-secondary gap-2">
              <FiPauseCircle className="w-4 h-4" />
              Close
            </button>
          )}
          <button onClick={handleDelete} className="btn-danger gap-2">
            <FiTrash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>

      {survey.isPublished && survey.shareLink && (
        <div className="card p-4 mb-6 bg-primary-50 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-900">Share Link</p>
              <p className="text-sm text-primary-700 truncate max-w-md">
                {window.location.origin}/survey/{survey.shareLink}
              </p>
            </div>
            <button onClick={copyShareLink} className="btn-primary gap-2">
              <FiCopy className="w-4 h-4" />
              Copy
            </button>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6 text-center">
          <p className="text-3xl font-bold text-primary-600">{survey.questions.length}</p>
          <p className="text-gray-600 mt-1">Questions</p>
        </div>
        <div className="card p-6 text-center">
          <p className="text-3xl font-bold text-green-600">{analytics?.totalResponses || 0}</p>
          <p className="text-gray-600 mt-1">Responses</p>
        </div>
        <div className="card p-6 text-center">
          <p className="text-3xl font-bold text-purple-600">{survey.category}</p>
          <p className="text-gray-600 mt-1 capitalize">Category</p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Questions</h2>
        {survey.questions.map((question, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-start gap-4">
              <span className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </span>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{question.text}</p>
                <p className="text-sm text-gray-500 mt-1">{questionTypeLabels[question.type]}</p>
                {question.options && question.options.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {question.options.map((option, optIndex) => (
                      <li key={optIndex} className="flex items-center gap-2 text-gray-600">
                        <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                        {option}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SurveyView;
