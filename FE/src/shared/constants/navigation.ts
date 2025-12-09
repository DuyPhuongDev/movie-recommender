/**
 * Navigation constants cho các role khác nhau
 */

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Settings,
  BarChart3,
  MessageSquare,
  FileText,
  Calendar,
  Award,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

/**
 * Navigation cho Admin
 */
export const ADMIN_NAV: NavItem[] = [
  {
    title: "Tổng quan",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Quản lý học viên",
    href: "/admin/students",
    icon: Users,
  },
  {
    title: "Quản lý giáo viên",
    href: "/admin/teachers",
    icon: GraduationCap,
  },
  {
    title: "Quản lý khóa học",
    href: "/admin/courses",
    icon: BookOpen,
  },
  {
    title: "Báo cáo",
    href: "/admin/reports",
    icon: BarChart3,
  },
  {
    title: "Cài đặt",
    href: "/admin/settings",
    icon: Settings,
  },
];

/**
 * Navigation cho Student
 */
export const STUDENT_NAV: NavItem[] = [
  {
    title: "Tổng quan",
    href: "/student/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Khóa học của tôi",
    href: "/student/courses",
    icon: BookOpen,
  },
  {
    title: "Lịch học",
    href: "/student/schedule",
    icon: Calendar,
  },
  {
    title: "Thảo luận",
    href: "/student/discussions",
    icon: MessageSquare,
  },
  {
    title: "Bài tập",
    href: "/student/assignments",
    icon: FileText,
  },
  {
    title: "Thành tích",
    href: "/student/achievements",
    icon: Award,
  },
];

/**
 * Navigation cho Teacher
 */
export const TEACHER_NAV: NavItem[] = [
  {
    title: "Tổng quan",
    href: "/teacher/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Khóa học của tôi",
    href: "/teacher/courses",
    icon: BookOpen,
  },
  {
    title: "Học viên",
    href: "/teacher/students",
    icon: Users,
  },
  {
    title: "Bài giảng",
    href: "/teacher/lessons",
    icon: FileText,
  },
  {
    title: "Thảo luận",
    href: "/teacher/discussions",
    icon: MessageSquare,
  },
  {
    title: "Báo cáo",
    href: "/teacher/reports",
    icon: BarChart3,
  },
];

/**
 * Type cho user role
 */
export type UserRole = "admin" | "student" | "teacher";

/**
 * Get navigation items dựa trên role
 */
export function getNavByRole(role: UserRole): NavItem[] {
  switch (role) {
    case "admin":
      return ADMIN_NAV;
    case "student":
      return STUDENT_NAV;
    case "teacher":
      return TEACHER_NAV;
    default:
      return STUDENT_NAV;
  }
}

