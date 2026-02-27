import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin, Award } from 'lucide-react';

const Footer = () => {
  const companies = ["Infosys", "Capgemini", "Accenture", "Wipro", "Cognizant", "TCS", "HCL Tech", "Mahindra"];
  const courses = ["Power BI + SQL + DAX", "Tableau + SQL", "Data Science with Python", "Data Science with R", "Big Data (Hadoop)", "Clinical SAS", "SAS Programming", "Credit Risk"];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-blue-400" />
              <span className="font-bold text-xl">LOHS Software solutions</span>
            </div>
            <p className="text-gray-400 mb-4">
              100% Training & Placement Assistance in ALL MNC Companies! Your gateway to dream career.
            </p>
            <div className="bg-yellow-400 text-gray-900 p-3 rounded-lg font-bold text-center">
              2022 to 2026 PASSOUT ELIGIBLE
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/courses" className="text-gray-400 hover:text-blue-400 transition-colors">Courses</Link></li>
              <li><Link to="/companies" className="text-gray-400 hover:text-blue-400 transition-colors">Companies</Link></li>
              <li><Link to="/jobs" className="text-gray-400 hover:text-blue-400 transition-colors">Jobs</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Placement Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Placements</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">✓ Banking Placements</li>
              <li className="text-gray-400">✓ Sales Placements</li>
              <li className="text-gray-400">✓ Insurance Placements</li>
              <li className="text-gray-400">✓ Finance Placements</li>
              <li className="text-gray-400 mt-4 font-semibold text-white">Eligibility:</li>
              <li className="text-gray-400">Degree | B.Tech | B.Pharmacy | MBA | Any Graduate</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <a href="tel:+919573344275" className="text-gray-400 hover:text-blue-400 transition-colors">
                  +91 95733 44275
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span className="text-gray-400">lohssoftwaresolutions@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span className="text-gray-400">A square business center 4th floor,ramnagar vishakapatnam, andhrapradesh ,India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="grid md:grid-cols-2 gap-4 text-center md:text-left">
            <p className="text-gray-400">
              © 2026 LOHS Career Platform. All rights reserved.
            </p>
            <p className="text-gray-400 md:text-right">
              ⭐ 100% Training & Placement in ALL MNC Companies
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;