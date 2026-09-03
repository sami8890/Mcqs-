/**
 * Scoring & Assessment Engine for SAMI GABOL — FINAL SKILLS ASSESSMENT
 */

import { getQuestionsForTrack } from '../data/questions';
import { ExamResult, ExamTrack, OptionKey, Subject, SubjectResult } from '../types';

export function getPerformanceFeedback(percentage: number): string {
  if (percentage >= 90) {
    return 'Excellent performance!';
  } else if (percentage >= 80) {
    return 'Great job! Strong understanding.';
  } else if (percentage >= 70) {
    return 'Good work! A little more practice can make your skills stronger.';
  } else if (percentage >= 60) {
    return 'Fair performance. Review the core concepts.';
  } else {
    return 'Keep practicing. Focus on the fundamental concepts.';
  }
}

export function evaluateExam(
  studentName: string,
  answers: Record<number, OptionKey> = {},
  track: ExamTrack = 'standard'
): ExamResult {
  const trimmedName = (studentName || 'Student').trim();
  const questionsBank = getQuestionsForTrack(track);

  let totalScore = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const subjectStats: Record<Subject, { score: number; total: number; correct: number; incorrect: number; unanswered: number }> = {
    HTML: { score: 0, total: 0, correct: 0, incorrect: 0, unanswered: 0 },
    CSS: { score: 0, total: 0, correct: 0, incorrect: 0, unanswered: 0 },
    Excel: { score: 0, total: 0, correct: 0, incorrect: 0, unanswered: 0 },
  };

  const validOptions = new Set<OptionKey>(['A', 'B', 'C', 'D']);
  const questionReviews: import('../types').QuestionReviewItem[] = [];

  for (const q of questionsBank) {
    const sub = q.subject;
    subjectStats[sub].total += 1;

    const studentAnswer = answers[q.id];

    if (!studentAnswer || !validOptions.has(studentAnswer)) {
      unansweredCount += 1;
      subjectStats[sub].unanswered += 1;
      questionReviews.push({
        id: q.id,
        subject: q.subject,
        question: q.question,
        options: q.options,
        studentAnswer: null,
        correctAnswer: q.correctAnswer,
        isCorrect: false,
        status: 'unanswered',
      });
    } else if (studentAnswer === q.correctAnswer) {
      totalScore += 1;
      correctCount += 1;
      subjectStats[sub].score += 1;
      subjectStats[sub].correct += 1;
      questionReviews.push({
        id: q.id,
        subject: q.subject,
        question: q.question,
        options: q.options,
        studentAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect: true,
        status: 'correct',
      });
    } else {
      incorrectCount += 1;
      subjectStats[sub].incorrect += 1;
      questionReviews.push({
        id: q.id,
        subject: q.subject,
        question: q.question,
        options: q.options,
        studentAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect: false,
        status: 'incorrect',
      });
    }
  }

  const rawPercentage = (totalScore / questionsBank.length) * 100;
  const percentage = Math.round(rawPercentage * 100) / 100;

  const subjectNames: Record<Subject, string> = {
    HTML: track === 'advanced' ? 'Advanced HTML5' : 'HTML',
    CSS: track === 'advanced' ? 'Advanced CSS3' : 'Basic CSS',
    Excel: track === 'advanced' ? 'Advanced Excel Logic' : 'Microsoft Excel',
  };

  const subjectBreakdown: Record<Subject, SubjectResult> = {
    HTML: {
      subject: 'HTML',
      displayName: subjectNames.HTML,
      score: subjectStats.HTML.score,
      total: subjectStats.HTML.total,
      percentage: Math.round((subjectStats.HTML.score / subjectStats.HTML.total) * 100 * 100) / 100,
      correctCount: subjectStats.HTML.correct,
      incorrectCount: subjectStats.HTML.incorrect,
      unansweredCount: subjectStats.HTML.unanswered,
    },
    CSS: {
      subject: 'CSS',
      displayName: subjectNames.CSS,
      score: subjectStats.CSS.score,
      total: subjectStats.CSS.total,
      percentage: Math.round((subjectStats.CSS.score / subjectStats.CSS.total) * 100 * 100) / 100,
      correctCount: subjectStats.CSS.correct,
      incorrectCount: subjectStats.CSS.incorrect,
      unansweredCount: subjectStats.CSS.unanswered,
    },
    Excel: {
      subject: 'Excel',
      displayName: subjectNames.Excel,
      score: subjectStats.Excel.score,
      total: subjectStats.Excel.total,
      percentage: Math.round((subjectStats.Excel.score / subjectStats.Excel.total) * 100 * 100) / 100,
      correctCount: subjectStats.Excel.correct,
      incorrectCount: subjectStats.Excel.incorrect,
      unansweredCount: subjectStats.Excel.unanswered,
    },
  };

  const attemptId = 'SG-' + Math.random().toString(36).substring(2, 9).toUpperCase();

  return {
    studentName: trimmedName,
    totalScore,
    maxScore: questionsBank.length,
    percentage,
    correctCount,
    incorrectCount,
    unansweredCount,
    track,
    subjectBreakdown,
    performanceFeedback: getPerformanceFeedback(percentage),
    submittedAt: new Date().toISOString(),
    attemptId,
    questionReviews,
  };
}
