import { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

const STAFF_PORTAL_URL = 'https://29.qservers.net:2096/';

const StaffPortal = () => {
  useEffect(() => {
    window.location.href = STAFF_PORTAL_URL;
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-secondary/10 mb-6">
          <ExternalLink className="h-5 w-5 text-secondary" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-foreground">
          Opening staff portal…
        </h1>
        <p className="mt-3 text-muted-foreground">
          You are being redirected to the secure Medinex staff workspace.
        </p>
        <a
          href={STAFF_PORTAL_URL}
          className="mt-6 inline-flex items-center gap-2 text-secondary hover:underline font-medium"
        >
          Click here if you are not redirected
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
};

export default StaffPortal;
