export const buildMailto = (email: string) => `mailto:${email}`;

export const openEmailClient = (email: string) => {
  window.location.href = buildMailto(email);
};
