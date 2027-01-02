import type React from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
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
  usePageMeta(title, description);

  return (
    <div className="wrap">
      <Link className="back" to="/projects/cipher-tools">
        ← cipher tools
      </Link>
      <header className="page-head">
        <h1>{heading}</h1>
        <p>{description}</p>
      </header>
      <div className="mt-8 space-y-6">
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
