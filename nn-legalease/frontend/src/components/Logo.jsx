// NN LegalEase emblem (gold scales of justice on black). The artwork lives in /public/logo-mark.png and /public/logo.jpg.
export default function Logo({ size = 40 }) {
  return <img className="brand-logo" src="/logo-mark.png" width={size} height={size} alt="NN LegalEase" />;
}
