import { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet";
import { FiArrowLeft, FiArrowRight, FiCheckCircle, FiChevronRight, FiPhoneCall } from "react-icons/fi";
import BookingLink from "../../components/BookingLink";
import serviceData from "../services/serviceData";
import {
  CARE_FINDER_FORMSPREE_ENDPOINT,
} from "../../config/careFinder";
import { trackContactConversion } from "../../utils/googleAdsTracking";

import { buildQuestions, answerLabels, pruneAnswers, toggleAnswer, topics } from "./questions";

const CareFinder = () => {
  const services = useMemo(
    () => [
      ...serviceData.map((service) => service.name),
      "Not sure which service fits",
    ],
    [],
  );
  const [step, setStep] = useState("details");
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    service: "",
    consent: false,
  });
  const [answers, setAnswers] = useState({});
  const questions = useMemo(() => buildQuestions(answers), [answers]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const headingRef = useRef(null);
  const [formError, setFormError] = useState("");

  const currentQuestion = questions[questionIndex];
  const selectedTopic = topics.find(topic => topic.id === answers.concern);
  const currentAnswer = answers[currentQuestion?.id];
  const hasAnswer = Array.isArray(currentAnswer) ? currentAnswer.length > 0 : Boolean(currentAnswer);
  const summary = questions.filter(question => ["concern", "duration", "impact", "goal", "format", "timing", "barriers"].includes(question.id))
    .map(question => ({ label: question.label, value: answerLabels(question, answers[question.id]) }))
    .filter(item => item.value);

  useEffect(() => {
    if (step !== "details") {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ behavior: "instant", block: "center" });
    }
  }, [step, questionIndex]);

  const submitLead = async (event) => {
    event.preventDefault();
    setFormError("");
    setIsSubmittingLead(true);

    try {
      const formData = new FormData();
      formData.append("fullName", lead.name);
      formData.append("email", lead.email);
      formData.append("phone", lead.phone);
      formData.append("care_finder_state", lead.state);
      formData.append("care_finder_service", lead.service);
      formData.append("Message", "Care Finder lead submitted. The visitor has started the non-diagnostic care guide.");
      formData.append("_subject", `Care Finder lead: ${lead.service}`);

      const response = await fetch(CARE_FINDER_FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) throw new Error("Lead submission failed");

      trackContactConversion();
      setAnswers({});

      setQuestionIndex(0);
      setStep("questions");
    } catch {
      setFormError(
        "We could not save your contact details. Please try again or call 443-295-6600.",
      );
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const selectAnswer = (value) => {
    if (currentQuestion.id === "safety" && value === "urgent") {
      setAnswers(previous => ({ ...previous, safety: value }));
      setStep("crisis");
      return;
    }
    setAnswers(previous => {
      const nextValue = toggleAnswer(currentQuestion, previous[currentQuestion.id], value);
      return pruneAnswers({ ...previous, [currentQuestion.id]: nextValue });
    });
  };

  const nextQuestion = (skip = false) => {
    if (!skip && !hasAnswer) return;
    if (skip) {
      setAnswers(previous => pruneAnswers({ ...previous, [currentQuestion.id]: "skipped" }));
    }
    if (questionIndex === questions.length - 1) setStep("result");
    else setQuestionIndex(index => index + 1);
  };

  return (
    <main className="bg-[#f6f9fc] px-4 py-10 sm:py-14">
      <Helmet>
        <title>Find Your Care Path | Tinka Health Services</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta
          name="description"
          content="Explore an appropriate next step for care at Tinka Health Services. This guide does not provide a diagnosis or emergency support."
        />
      </Helmet>
      <section className="mx-auto max-w-3xl rounded-2xl border border-[#d5e5f4] bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#005ab0]">
          Tinka Health Services
        </p>
        {step === "details" && (
          <>
            <h1 className="mt-2 text-3xl font-bold text-[#06192f] sm:text-4xl">
              Tell us a little about what you need
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-slate-700">
              Share the kind of support you&apos;re looking for, then explore tailored
              questions, one at a time. You can go back or skip optional questions. Your answers stay in this browser tab and are not sent with your contact details.
            </p>
            <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-950">
              This tool does not diagnose conditions or provide emergency care.
              If you are in immediate danger, call 911 or 988 now.
            </p>
            <form className="mt-7 grid gap-5 sm:grid-cols-2" onSubmit={submitLead}>
              <label className="block text-sm font-semibold text-slate-800">
                First name
                <input
                  required
                  autoComplete="given-name"
                  value={lead.name}
                  onChange={(event) => setLead({ ...lead, name: event.target.value })}
                  className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-[#005ab0] focus:ring-2 focus:ring-[#005ab0]/20"
                />
              </label>
              <label className="block text-sm font-semibold text-slate-800">
                Email address
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={lead.email}
                  onChange={(event) => setLead({ ...lead, email: event.target.value })}
                  className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-[#005ab0] focus:ring-2 focus:ring-[#005ab0]/20"
                />
              </label>
              <label className="block text-sm font-semibold text-slate-800">
                Phone number
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  value={lead.phone}
                  onChange={(event) => setLead({ ...lead, phone: event.target.value })}
                  className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-[#005ab0] focus:ring-2 focus:ring-[#005ab0]/20"
                />
              </label>
              <label className="block text-sm font-semibold text-slate-800">
                Where do you live?
                <select
                  required
                  value={lead.state}
                  onChange={(event) => setLead({ ...lead, state: event.target.value })}
                  className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-[#005ab0] focus:ring-2 focus:ring-[#005ab0]/20"
                >
                  <option value="">Choose one</option>
                  <option value="Maryland">Maryland</option>
                  <option value="Washington, DC">Washington, DC</option>
                  <option value="Virginia">Virginia</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label className="block text-sm font-semibold text-slate-800 sm:col-span-2">
                What support are you looking for?
                <select
                  required
                  value={lead.service}
                  onChange={(event) => setLead({ ...lead, service: event.target.value })}
                  className="mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-[#005ab0] focus:ring-2 focus:ring-[#005ab0]/20"
                >
                  <option value="">Choose a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex gap-3 text-sm leading-6 text-slate-700 sm:col-span-2">
                <input
                  required
                  type="checkbox"
                  checked={lead.consent}
                  onChange={(event) => setLead({ ...lead, consent: event.target.checked })}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#005ab0]"
                />
                I agree that Tinka Health Services may contact me about care.
                Please do not include private medical details in this form.
              </label>
              {formError && <p className="text-sm font-medium text-red-700 sm:col-span-2">{formError}</p>}
              <button
                type="submit"
                disabled={isSubmittingLead}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#005ab0] px-6 font-bold text-white hover:bg-[#00427f] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
              >
                {isSubmittingLead ? "Saving your details..." : "Continue to questions"}
                <FiArrowRight aria-hidden="true" />
              </button>
            </form>
          </>
        )}

        {step === "questions" && currentQuestion && (
          <>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-[#005ab0]">
              <p>{currentQuestion.section}</p>

            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#dbeaf7]" role="progressbar" aria-label="Questionnaire progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={questionIndex + 1}>
              <div className="h-full rounded-full bg-[#005ab0] transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} />
            </div>
            <div key={currentQuestion.id} className="care-question-enter">
              <h1 ref={headingRef} tabIndex={-1} id="care-question-title" className="mt-7 text-2xl font-bold text-[#06192f] outline-none sm:text-3xl">{currentQuestion.label}</h1>
              <p id="care-question-helper" className="mt-3 text-sm leading-6 text-slate-600">
                {currentQuestion.helper || "Take your time. Choose what feels closest to your experience."}
                {currentQuestion.multiple && " You can choose more than one."}
              </p>
              <div className="mt-6 grid gap-3" role="group" aria-labelledby="care-question-title" aria-describedby="care-question-helper">
                {currentQuestion.options.map(option => {
                  const selected = Array.isArray(currentAnswer) ? currentAnswer.includes(option.value) : currentAnswer === option.value;
                  return (
                    <button type="button" key={option.value} aria-pressed={selected} onClick={() => selectAnswer(option.value)}
                      className={`flex min-h-16 items-center justify-between gap-3 rounded-xl border-2 px-4 py-4 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005ab0] ${selected ? "border-[#005ab0] bg-[#eef6fd] text-[#005ab0]" : "border-[#dce7f0] bg-white text-[#123456] hover:border-[#9fc8ee] hover:bg-[#f6faff]"}`}>
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center border ${currentQuestion.multiple ? "rounded-md" : "rounded-full"} ${selected ? "border-[#005ab0] bg-[#005ab0] text-white" : "border-slate-300"}`} aria-hidden="true">{selected && <FiCheckCircle size={16} />}</span>
                      <span className="flex-1">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button type="button" disabled={questionIndex === 0} onClick={() => setQuestionIndex(index => index - 1)} className="inline-flex min-h-12 items-center gap-2 rounded-lg px-3 font-semibold text-[#005ab0] disabled:opacity-30 focus-visible:outline focus-visible:outline-2">
                <FiArrowLeft aria-hidden="true" /> Back
              </button>
              <div className="flex items-center gap-3">

                <button type="button" disabled={!hasAnswer} onClick={() => nextQuestion()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#005ab0] px-5 font-bold text-white hover:bg-[#00427f] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005ab0]">
                  {questionIndex === questions.length - 1 ? "See my summary" : "Continue"}<FiArrowRight aria-hidden="true" />
                </button>
              </div>
            </div>
            {!currentQuestion.required && (
              <div className="mt-2 text-center">
                <button type="button" onClick={() => nextQuestion(true)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-slate-600 underline underline-offset-4 hover:text-[#005ab0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005ab0]">
                  Skip this question <FiChevronRight aria-hidden="true" />
                </button>
                <p className="text-xs leading-5 text-slate-500">You can skip any optional question.</p>
              </div>
            )}
            <p className="mt-4 text-xs leading-5 text-slate-500">This is a care guide, not a diagnosis. You can leave at any time. Answers are not saved after you reload or leave this page.</p>
          </>
        )}
        {step === "crisis" && (
          <>
            <h1 ref={headingRef} tabIndex={-1} className="mt-3 text-3xl font-bold text-[#06192f] outline-none">Please get immediate support now.</h1>
            <p className="mt-4 leading-7 text-slate-700">
              This guide cannot provide emergency help. If you or someone else may be in immediate danger, call 911. You can also call or text 988 in the United States for the Suicide & Crisis Lifeline.
            </p>
            <a
              href="tel:988"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#005ab0] px-6 font-bold text-white hover:bg-[#00427f]"
            >
              <FiPhoneCall aria-hidden="true" /> Call 988
            </a>
          </>
        )}

        {step === "result" && (
          <>
            <FiCheckCircle className="mt-6 text-[#16844c]" size={44} aria-hidden="true" />
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.12em] text-[#005ab0]">Your care path result</p>
            <h1 ref={headingRef} tabIndex={-1} className="mt-5 text-3xl font-bold text-[#06192f] outline-none sm:text-4xl">A clearer starting point for your care</h1>
            <p className="mt-4 leading-7 text-slate-700">
              {selectedTopic ? `You chose to explore ${selectedTopic.label.toLowerCase()}. ` : "You have taken time to explore what you need. "}
              A first appointment is a place to discuss your experiences and ask which care options fit. This guide does not determine a diagnosis, treatment or urgency.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">You originally selected {lead.service}. {answers.concern === "weight" || answers.concern === "preventive" ? "Ask our team about the relevant health service and appointment availability." : "Ask our team about an initial consultation to discuss the concerns you selected."}</p>
            {summary.length > 0 ? (
              <dl className="mt-6 divide-y divide-[#d5e5f4] rounded-xl border border-[#d5e5f4] bg-[#f6faff] px-5">
                {summary.map(item => <div key={item.label} className="py-4"><dt className="text-sm text-slate-600">{item.label}</dt><dd className="mt-1 font-semibold text-[#06192f]">{item.value}</dd></div>)}
              </dl>
            ) : <p className="mt-5 text-slate-600">You skipped the optional questions. Our team can help you explore where to begin.</p>}
            <p className="mt-4 text-sm leading-6 text-slate-600">Your questionnaire answers have not been sent to our team. You can discuss this summary at your appointment. Availability and suitability of care are confirmed by the provider.</p>
            <button type="button" onClick={() => { setQuestionIndex(0); setStep("questions"); }} className="mt-4 min-h-11 rounded-lg font-semibold text-[#005ab0] underline underline-offset-4">Review my answers</button>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <BookingLink href="/booking?source=care-finder" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#005ab0] px-6 font-bold text-white hover:bg-[#00427f]">
                Book an Appointment
              </BookingLink>
              <a href="tel:+14432956600" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#9fc8ee] px-6 font-bold text-[#005ab0] hover:bg-[#eef6fd]">
                Call Our Team
              </a>
            </div>
          </>
        )}
      </section>
    </main>
  );
};

export default CareFinder;
