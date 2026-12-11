"use client";
import { SEEDED_RESULTS, type ExamResult } from "./data";

export type Session = { role: "student" | "admin"; id: string } | null;

export function getSession(): Session {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem("barprep_session") || "null"); } catch { return null; }
}
export function setSession(s: Session) {
  if (s) localStorage.setItem("barprep_session", JSON.stringify(s));
  else localStorage.removeItem("barprep_session");
}
export function getResults(): ExamResult[] {
  if (typeof window === "undefined") return SEEDED_RESULTS;
  try {
    const local = JSON.parse(localStorage.getItem("barprep_results") || "[]") as ExamResult[];
    return [...local, ...SEEDED_RESULTS];
  } catch { return SEEDED_RESULTS; }
}
export function saveResult(r: ExamResult) {
  const local = JSON.parse(localStorage.getItem("barprep_results") || "[]") as ExamResult[];
  local.unshift(r);
  localStorage.setItem("barprep_results", JSON.stringify(local));
}
export function getStudents(): { id: string; batch: string }[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("barprep_students") || "[]"); } catch { return []; }
}
export function addStudent(id: string, batch: string) {
  const list = getStudents();
  if (list.some((s) => s.id === id)) return false;
  list.push({ id, batch });
  localStorage.setItem("barprep_students", JSON.stringify(list));
  return true;
}
