import { Sparkles } from 'lucide-react';

export default function BrandLogo({ small = false }) {
  return <div className={`brand-logo ${small ? 'brand-logo-small' : ''}`}>
    <span className="brand-mark"><Sparkles size={small ? 16 : 19} /></span>
    <span>ALL <b>IN</b></span>
  </div>;
}
