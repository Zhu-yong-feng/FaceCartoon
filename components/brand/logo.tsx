import { cn } from "@/lib/utils";

interface LogoIconProps {
  className?: string;
  size?: number;
}

/**
 * FaceCartoon Logo Icon - 纯图形版本
 * 设计理念：抽象几何人脸 - 现代科技风格
 * 类似 Discord/Twitter 等现代 SaaS 产品的设计语言
 */
export function LogoIcon({ className, size = 32 }: LogoIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={cn("flex-shrink-0", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* 主渐变 */}
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#9333ea" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>

        {/* 金色渐变 */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* 抽象人脸轮廓 - 几何化设计 */}
      <g>
        {/* 外层圆角方形边框 - 科技感 */}
        <rect
          x="8"
          y="8"
          width="48"
          height="48"
          rx="12"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="3"
        />

        {/* 人脸上半部分 - 额头轮廓 */}
        <path
          d="M 20 20 L 44 20 L 44 26 Q 44 28 42 28 L 22 28 Q 20 28 20 26 Z"
          fill="url(#logoGradient)"
          opacity="0.9"
        />

        {/* 左眼 - 几何化设计 */}
        <rect
          x="22"
          y="30"
          width="8"
          height="8"
          rx="2"
          fill="url(#logoGradient)"
        />

        {/* 右眼 - 几何化设计 */}
        <rect
          x="34"
          y="30"
          width="8"
          height="8"
          rx="2"
          fill="url(#logoGradient)"
        />

        {/* 微笑 - 折线设计 */}
        <polyline
          points="24,44 32,50 40,44"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* AI 魔法点缀 - 右上角小方块 */}
        <rect
          x="50"
          y="10"
          width="6"
          height="6"
          rx="1"
          fill="url(#goldGradient)"
          opacity="0.9"
        />

        {/* 科技感装饰 - 左上角小点 */}
        <rect
          x="8"
          y="50"
          width="4"
          height="4"
          rx="1"
          fill="url(#logoGradient)"
          opacity="0.5"
        />

        {/* 科技感装饰 - 右下角小点 */}
        <rect
          x="52"
          y="50"
          width="4"
          height="4"
          rx="1"
          fill="url(#logoGradient)"
          opacity="0.5"
        />
      </g>
    </svg>
  );
}

interface LogoProps {
  className?: string;
  iconSize?: number;
  showText?: boolean;
  textClassName?: string;
}

/**
 * FaceCartoon Logo - 完整版本（图标 + 文字）
 */
export function Logo({
  className,
  iconSize = 40,
  showText = true,
  textClassName,
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <LogoIcon size={iconSize} />
      {showText && (
        <span
          className={cn(
            "text-2xl font-bold bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent",
            textClassName
          )}
        >
          FaceCartoon
        </span>
      )}
    </div>
  );
}
