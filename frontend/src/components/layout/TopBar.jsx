import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import config from '../../config';

export default function TopBar() {
  return <div className="location-strip"><div>
    <span><MapPin size={13} aria-hidden="true" />{config.brand.serviceArea}</span>
    <Link to="/contact">Contact the studio <span aria-hidden="true">↗</span></Link>
  </div></div>;
}
