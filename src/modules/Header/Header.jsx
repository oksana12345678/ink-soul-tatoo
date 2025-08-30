import React from 'react';
import data from '../../shared/data/header.json';
import Link from 'next/link';
import Image from 'next/image';
import logo from '../../../public/logo_ink.jpg';
import { TfiInstagram } from 'react-icons/tfi';
import { SlSocialFacebook } from 'react-icons/sl';

const iconsMap = {
  Instagram: <TfiInstagram />,
  Facebook: <SlSocialFacebook />,
};

const Header = () => {
  return (
    <header className="w-[1440px] p-4 bg-transparent text-white text-2xl fixed top-0 left-1/2 -translate-x-1/2 flex z-50">
      <nav className="w-full flex justify-between items-center mx-auto">
        <div className="width-[60px] height-[60px] rounded-full overflow-hidden">
          <Image src={logo} alt="logo" width={60} height={60} />
        </div>

        <ul className="flex space-x-6 justify-center">
          {data.nav.map((item, index) => (
            <li key={index} className=" transition duration-300">
              <Link
                href={item.url}
                className="hover:text-shadow-lg-amber-800  transition duration-300"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="flex space-x-4">
          {data.socials.map((item, index) => (
            <li key={index}>
              <Link
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 hover:text-pink-400 transition"
              >
                {iconsMap[item.platform]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
