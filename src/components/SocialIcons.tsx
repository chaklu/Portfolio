import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaLink,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import "./styles/SocialIcons.css";
import { usePortfolio, SocialLinkData } from "../context/PortfolioContext";

// Map platform name to icon component
const getPlatformIcon = (platform: string) => {
  const p = platform.toLowerCase();
  if (p === "github") return <FaGithub />;
  if (p === "linkedin") return <FaLinkedinIn />;
  if (p === "twitter" || p === "x") return <FaXTwitter />;
  if (p === "whatsapp") return <FaWhatsapp />;
  if (p === "email" || p === "mail") return <MdEmail />;
  if (p === "instagram") return <FaInstagram />;
  if (p === "youtube") return <FaYoutube />;
  return <FaLink />;
};

const SocialIcons = () => {
  const { socialLinks } = usePortfolio();

  const formatHref = (link: SocialLinkData): string => {
    if (link.platform.toLowerCase() === "email" || link.platform.toLowerCase() === "mail") {
      return link.url.startsWith("mailto:") ? link.url : `mailto:${link.url}`;
    }
    return link.url;
  };

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        {socialLinks.map((link) => (
          <span key={link.id ?? link.platform}>
            <a
              href={formatHref(link)}
              target={link.platform.toLowerCase() === "email" ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={link.platform}
            >
              {getPlatformIcon(link.platform)}
            </a>
          </span>
        ))}
      </div>
    </div>
  );
};

export default SocialIcons;
