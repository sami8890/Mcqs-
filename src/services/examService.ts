import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  query,
  orderBy,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ExamResult, OptionKey, SavedExamAttempt, UserProfile } from '../types';

/**
 * Creates or updates user profile in Firestore
 */
export async function syncUserProfile(
  uid: string,
  email: string,
  name: string
): Promise<UserProfile> {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  const now = new Date().toISOString();

  if (snap.exists()) {
    const existing = snap.data() as UserProfile;
    const updated: Partial<UserProfile> = {
      lastLoginAt: now,
      name: name || existing.name || 'Candidate',
    };
    await updateDoc(userRef, updated);
    return {
      ...existing,
      ...updated,
    };
  } else {
    const newProfile: UserProfile = {
      uid,
      name: name || 'Candidate',
      email: email || '',
      createdAt: now,
      lastLoginAt: now,
      totalAttempts: 0,
      highestScore: 0,
      highestPercentage: 0,
      hasPassed: false,
    };
    await setDoc(userRef, newProfile);
    return newProfile;
  }
}

/**
 * Fetches user profile
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    return null;
  } catch (err) {
    console.warn('Error fetching user profile:', err);
    return null;
  }
}

/**
 * Saves a completed exam attempt to the user's private Firestore subcollection
 * AND to the global `all_exam_attempts` collection for verifiable instructor records
 */
export async function saveExamAttempt(
  userId: string,
  result: ExamResult,
  answers: Record<number, OptionKey>,
  userEmail?: string
): Promise<void> {
  try {
    const attemptId = result.attemptId || `attempt_${Date.now()}`;
    const attemptRef = doc(db, 'users', userId, 'exam_attempts', attemptId);
    const globalAttemptRef = doc(db, 'all_exam_attempts', attemptId);

    const attemptData: SavedExamAttempt = {
      attemptId,
      userId,
      studentName: result.studentName,
      track: result.track || 'standard',
      totalScore: result.totalScore,
      maxScore: result.maxScore,
      percentage: result.percentage,
      correctCount: result.correctCount,
      incorrectCount: result.incorrectCount,
      unansweredCount: result.unansweredCount,
      subjectBreakdown: result.subjectBreakdown,
      performanceFeedback: result.performanceFeedback,
      submittedAt: result.submittedAt || new Date().toISOString(),
      answers,
      questionReviews: result.questionReviews,
    };

    // Save in user's subcollection
    await setDoc(attemptRef, attemptData);

    // Save summary in global attempts collection (for instructor evaluation & public transcript verification)
    try {
      await setDoc(globalAttemptRef, {
        ...attemptData,
        userEmail: userEmail || '',
        hasPassed: result.percentage >= 60,
      });
    } catch (globalErr) {
      console.warn('Could not write to all_exam_attempts:', globalErr);
    }

    // Update aggregate stats in user's profile
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const current = userSnap.data() as UserProfile;
      const totalAttempts = (current.totalAttempts || 0) + 1;
      const highestScore = Math.max(current.highestScore || 0, result.totalScore);
      const highestPercentage = Math.max(current.highestPercentage || 0, result.percentage);
      const hasPassed = (current.hasPassed || false) || result.percentage >= 60;

      await updateDoc(userRef, {
        totalAttempts,
        highestScore,
        highestPercentage,
        hasPassed,
        lastLoginAt: new Date().toISOString(),
      });
    }
  } catch (err) {
    console.error('Failed to save exam attempt to Firestore:', err);
    throw err;
  }
}

/**
 * Retrieves all registered exam attempts across all candidates (For Sir Sami Gabol Instructor Portal)
 */
export async function getAllGlobalExamAttempts(): Promise<(SavedExamAttempt & { userEmail?: string; hasPassed?: boolean })[]> {
  try {
    const attemptsRef = collection(db, 'all_exam_attempts');
    const snap = await getDocs(attemptsRef);
    const list: (SavedExamAttempt & { userEmail?: string; hasPassed?: boolean })[] = [];

    snap.forEach((d) => {
      list.push(d.data() as any);
    });

    return list.sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  } catch (err) {
    console.warn('Error fetching all global exam attempts:', err);
    return [];
  }
}

/**
 * Retrieves all previous exam attempts for a specific candidate, ordered latest first
 */
export async function getUserExamAttempts(userId: string): Promise<SavedExamAttempt[]> {
  try {
    const attemptsRef = collection(db, 'users', userId, 'exam_attempts');
    const q = query(attemptsRef, orderBy('submittedAt', 'desc'));
    const snap = await getDocs(q);

    const attempts: SavedExamAttempt[] = [];
    snap.forEach((docSnap) => {
      attempts.push(docSnap.data() as SavedExamAttempt);
    });

    return attempts;
  } catch (err) {
    console.warn('Error fetching exam attempts:', err);
    // Fallback if index is being generated: try simple fetch without order
    try {
      const attemptsRef = collection(db, 'users', userId, 'exam_attempts');
      const snap = await getDocs(attemptsRef);
      const attempts: SavedExamAttempt[] = [];
      snap.forEach((docSnap) => {
        attempts.push(docSnap.data() as SavedExamAttempt);
      });
      return attempts.sort(
        (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );
    } catch {
      return [];
    }
  }
}
