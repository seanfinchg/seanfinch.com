import type React from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "@/contexts/themeContext";
import { usePageMeta } from "@/hooks/usePageMeta";
import { getThemeClasses } from "@/utils/themeUtils";
import { Card, CardContent, CardHeader, CardTitle } from "./ui";

interface CipherPageProps {
  title: string;
  heading: string;
  description: string;
  /** Plain paragraphs for the "About" card under the tool. */
  about: string[];
  children: ReactNode;
}

const CipherPage: React.FC<CipherPageProps> = ({
  title,
  heading,
  description,
  about,
  children,
}) => {
  const { theme } = useTheme();
  usePageMeta(title, description);

  return (
    <div className={`min-h-screen ${getThemeClasses(theme)} py-8`}>
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        <Link
          to="/projects/cipher-tools"
          className="text-blue-500 hover:text-blue-600 font-monospace text-lg transition-all mb-4 flex w-fit items-center gap-2"
        >
          ← Back to Cipher Tools
        </Link>
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">{heading}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        {children}
        <Card>
          <CardHeader>
            <CardTitle>About {title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground max-w-3xl">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>Everything runs in your browser. Nothing you type is sent anywhere.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CipherPage;
