export function friendlyAuthError(raw: string, mode: "signin" | "signup" | "reset"): string {
  const m = raw.toLowerCase();
  if (m.includes("invalid login credentials"))
    return "Email or password is incorrect. If you signed up with Google, use the Google button. Forgot it? Use \"Forgot password?\" below.";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "An account with this email already exists. Sign in instead, or reset your password.";
  if (m.includes("email not confirmed"))
    return "Please confirm your email first. Check your inbox (and spam) for the confirmation link.";
  if (m.includes("password should be at least") || m.includes("weak password"))
    return "Password is too short or too weak. Use at least 8 characters with letters and numbers.";
  if (m.includes("rate limit") || m.includes("too many") || m.includes("security purposes"))
    return "Too many attempts. Please wait a minute and try again.";
  if (m.includes("invalid email") || m.includes("unable to validate email"))
    return "That email address does not look valid. Please check it.";
  if (m.includes("failed to fetch") || m.includes("network"))
    return "Network problem. Check your connection and try again.";
  if (m.includes("provider is not enabled") || m.includes("unsupported provider"))
    return "Google sign-in is not set up yet.";
  return mode === "signup" ? `Could not create your account: ${raw}` : `Something went wrong: ${raw}`;
}
