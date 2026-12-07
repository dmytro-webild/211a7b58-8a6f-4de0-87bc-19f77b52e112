"use client";

import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ButtonStaggerProps {
  text?: string;
  href?: string;
  onClick?: (e?: React.MouseEvent) => void;
  className?: string;
  children?: React.ReactNode;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: React.ReactNode;
}

const ButtonStagger = ({
  text,
  href,
  onClick,
  className = "",
  children,
  target,
  rel,
  type = "button",
  disabled = false,
  icon,
}: ButtonStaggerProps) => {
  const contentText = text || (typeof children === "string" ? children : "");

  const innerContent = (
    <>
      {contentText ? (
        <span className="inline-flex overflow-hidden py-0.5">
          {[...contentText].map((char, index) => (
            <span
              key={index}
              className="inline-block transition-transform duration-400 ease-out group-hover:-translate-y-[1.25em]"
              style={{
                textShadow: "0 1.25em currentColor",
                transitionDelay: `${index * 0.015}s`,
                whiteSpace: char === " " ? "pre" : undefined,
              }}
            >
              {char}
            </span>
          ))}
        </span>
      ) : (
        children
      )}
      {icon && <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
      {contentText && children && typeof children !== "string" ? children : null}
    </>
  );

  const baseClasses = cn(
    "group flex items-center justify-center cursor-pointer transition-all duration-300",
    className
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} target={target} rel={rel} className={baseClasses}>
        {innerContent}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {innerContent}
    </button>
  );
};

export default ButtonStagger;
