import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiTrash2, FiArrowLeft } from "react-icons/fi";
import toast from "react-hot-toast";
import { useCreateSurveyMutation } from "../services/api";

const QUESTION_TYPES = [
  { value: "text", label: "Text Response" },
  { value: "rating", label: "Rating Scale (1-5)" },
  { value: "multiple-choice", label: "Multiple Choice" },
  { value: "yes-no", label: "Yes / No" }
];

const CATEGORIES = [
  { value: "general", label: "General" },
  { value: "product", label: "Product" },
  { value: "service", label: "Service" },
  { value: "event", label: "Event" },
  { value: "other", label: "Other" }
];

function SurveyCreator() {
  const navigate = useNavigate();
  const [createSurvey, { isLoading }] = useCreateSurveyMutation();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("general");
  const [questions, setQuestions] = useState([
    { text: "", type: "text", options: [] }
  ]);

  const addQuestion = () => {
    setQuestions([...questions, { text: "", type: "text", options: [] }]);
  };

  const removeQuestion = (index) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const updateQuestion = (index, field, value) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    if (field === "type" && value !== "multiple-choice") {
      updated[index].options = [];
    }
    setQuestions(updated);
  };

  const addOption = (questionIndex) => {
    const updated = [...questions];
    updated[questionIndex].options.push("");
    setQuestions(updated);
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    const updated = [...questions];
    updated[questionIndex].options[optionIndex] = value;
    setQuestions(updated);
  };

  const removeOption = (questionIndex, optionIndex) => {
    const updated = [...questions];
    updated[questionIndex].options = updated[questionIndex].options.filter((_, i) => i !== optionIndex);
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter a survey title");
      return;
    }

    if (questions.some((q) => !q.text.trim())) {
      toast.error("All questions must have text");
      return;
    }

    try {
      await createSurvey({
        title,
        description,
        category,
        questions
      }).unwrap();

      toast.success("Survey created successfully!");
      navigate("/surveys");
    } catch (error) {
      if (error.data?.error === "Insufficient credits. Purchase more to create surveys.") {
        toast.error("You need at least 1 credit to create a survey. Please add credits.");
      } else {
        toast.error("Failed to create survey. Please try again.");
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate("/surveys")}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <FiArrowLeft className="w-4 h-4" />
        Back to Surveys
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-8">Create New Survey</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Survey Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-field"
                placeholder="e.g., Customer Satisfaction Survey"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-field"
                rows={3}
                placeholder="Brief description of your survey..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input-field"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Questions</h2>
            <button type="button" onClick={addQuestion} className="btn-secondary gap-2">
              <FiPlus className="w-4 h-4" />
              Add Question
            </button>
          </div>

          {questions.map((question, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <span className="text-sm font-medium text-gray-500">Question {index + 1}</span>
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(index)}
                    className="p-1 hover:bg-red-50 rounded text-red-600"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <input
                type="text"
                value={question.text}
                onChange={(e) => updateQuestion(index, "text", e.target.value)}
                className="input-field mb-4"
                placeholder="Enter your question..."
                required
              />

              <select
                value={question.type}
                onChange={(e) => updateQuestion(index, "type", e.target.value)}
                className="input-field mb-4"
              >
                {QUESTION_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>

              {question.type === "multiple-choice" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Options</label>
                  {question.options.map((option, optionIndex) => (
                    <div key={optionIndex} className="flex gap-2">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => updateOption(index, optionIndex, e.target.value)}
                        className="input-field"
                        placeholder={`Option ${optionIndex + 1}`}
                      />
                      {question.options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeOption(index, optionIndex)}
                          className="p-2 hover:bg-red-50 rounded text-red-600"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addOption(index)}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    + Add Option
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-4">
          <button type="submit" disabled={isLoading} className="btn-primary gap-2">
            {isLoading ? "Creating..." : "Create Survey"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/surveys")}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default SurveyCreator;
