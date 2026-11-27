export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePasswordStrength(password: string): string | null {
  if (!password || password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must include at least one uppercase letter.';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must include at least one lowercase letter.';
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must include at least one number.';
  }
  return null;
}

export function getDashboardPathForRole(
  role: string,
  onboardingCompleted = true
): string {
  if (role === 'admin') return '/admin/dashboard';
  if (role === 'freelancer' || role === 'student_partner') {
    return onboardingCompleted ? '/freelancer/dashboard' : '/freelancer/onboarding';
  }
  return '/customer/dashboard';
}
