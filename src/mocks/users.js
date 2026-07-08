import { USER_ROLES } from "@/types/user";

/**
 * @typedef {import("@/types/user").User & { password?: string }} MockUser
 */

/**
 * @type {MockUser[]}
 */
export const mockUsers = [
  {
    id: "user-hr-1",
    name: "John HR",
    email: "hr@company.com",
    password: "password123",
    role: USER_ROLES.HR,
    companyId: "company-1",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=JohnHR",
  },
  {
    id: "user-candidate-1",
    name: "Alex Candidate",
    email: "candidate@test.com",
    password: "password123",
    role: USER_ROLES.CANDIDATE,
    companyId: null,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AlexCandidate",
  },
];
