import { useState } from "react";
import { useParams } from "react-router-dom";
import { FiStar, FiCheck, FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import { useGetPublicSurveyQuery, useSubmitResponseMutation } from "../services/api";

function SurveyResponse() {
  const { shareLink } = useParams();
  const { data: survey, isLoading, isError } = useGetPublicSurveyQuery(shareLink);
  const [submitResponse, { isLoading: isSubmitting }] = useSubmitResponseMutation();

  const [respondent, setRespondent] = useState("");
  const [answers, setAnswers] = useState({});
  const [ratings, setRatings] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (questionIndex, value) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: value }));
  };

  const handleRating = (questionIndex, rating) => {
    setRatings((prev) => ({ ...prev, [questionIndex]: rating }));
    setAnswers((prev) => ({ ...prev, [questionIndex]: rating }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const answersArray = survey.questions.map((q, index) => ({
      questionId: q._id,
      answer: answers[index] || ""
    }));

    try {
      await submitResponse({
        shareLink,
        respondent: respondent || "Anonymous",
        answers: answersArray
      }).unwrap();

      setSubmitted(true);
      toast.success("Thank you for your feedback!");
    } catch {
      toast.error("Failed to submit response. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (isError || !survey) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <FiX className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Survey Not Available</h2>
        <p className="text-gray-600">This survey may have been closed or removed.</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiCheck className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
        <p className="text-gray-600">Your response has been submitted successfully.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="card p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{survey.title}</h1>
        {survey.description && <p className="text-gray-600">{survey.description}</p>}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="card p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Name (optional)
          </label>
          <input
            type="text"
            value={respondent}
            onChange={(e) => setRespondent(e.target.value)}
            className="input-field"
            placeholder="Anonymous"
          />
        </div>

        {survey.questions.map((question, index) => (
          <div key={question._id || index} className="card p-6">
            <p className="font-medium text-gray-900 mb-4">
              <span className="text-primary-600 mr-2">{index + 1}.</span>
              {question.text}
            </p>

            {question.type === "text" && (
              <textarea
                value={answers[index] || ""}
                onChange={(e) => handleAnswer(index, e.target.value)}
                className="input-field"
                rows={4}
                placeholder="Type your answer..."
                required
              />
            )}

            {question.type === "rating" && (
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleRating(index, star)}
                    className={`p-1 transition-colors ${
                      ratings[index] >= star ? "text-yellow-400" : "text-gray-300"
                    }`}
                  >
                    <FiStar className="w-8 h-8 fill-current" />
                  </button>
                ))}
              </div>
            )}

            {question.type === "yes-no" && (
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => handleAnswer(index, "Yes")}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-colors ${
                    answers[index] === "Yes"
                      ? "border-green-500 bg-green-50 text-green-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleAnswer(index, "No")}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-colors ${
                    answers[index] === "No"
                      ? "border-red-500 bg-red-50 text-red-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  No
                </button>
              </div>
            )}

            {question.type === "multiple-choice" && question.options && (
              <div className="space-y-2">
                {question.options.map((option, optIndex) => (
                  <label
                    key={optIndex}
                    className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                      answers[index] === option
                        ? "border-primary-500 bg-primary-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={() => handleAnswer(index, option)}
                      className="w-4 h-4 text-primary-600"
                      required
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}

        <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center">
          {isSubmitting ? "Submitting..." : "Submit Response"}
        </button>
      </form>
    </div>
  );
}

export default SurveyResponse;
