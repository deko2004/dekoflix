import React from "react";
import {
  HelpCircle,
  Home,
  User,
  Search,
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const icons = {
  HelpCircle,
  Home,
  User,
  Search,
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
};

function Icon({
  name,
  size = 24,
  color = "currentColor",
  className = "",
  strokeWidth = 2,
  ...props
}) {
  const IconComponent = icons[name] || HelpCircle;
  return (
    <IconComponent
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      className={className}
      {...props}
    />
  );
}
export default Icon;
