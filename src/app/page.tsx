import { UtensilsCrossed, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME || "MessBuddy";

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 animate-fade-in">
      {/* Logo / Brand */}
      <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-500 shadow-lg mb-6">
        <UtensilsCrossed className="h-10 w-10 text-white" />
      </div>

      <h1 className="text-3xl font-bold text-text-primary text-center">
        {appName}
      </h1>

      <p className="text-base text-text-secondary text-center mt-3 max-w-xs leading-relaxed">
        Manage your mess easily. Track meals, members &amp; billing — all from
        your phone.
      </p>

      {/* Action Buttons */}
      <div className="w-full max-w-sm mt-10 space-y-4">
        <Link
          href="/login"
          className="
            flex items-center justify-center gap-2
            w-full h-14
            bg-primary-500 text-white
            text-lg font-semibold
            rounded-xl
            shadow-button
            hover:bg-primary-600
            active:bg-primary-700
            transition-all duration-200
          "
        >
          Log In
          <ArrowRight className="h-5 w-5" />
        </Link>

        <Link
          href="/register"
          className="
            flex items-center justify-center gap-2
            w-full h-14
            bg-primary-50 text-primary-700
            text-lg font-semibold
            rounded-xl
            hover:bg-primary-100
            active:bg-primary-200
            transition-all duration-200
          "
        >
          Create Account
        </Link>
      </div>

      {/* Footer */}
      <p className="mt-auto pt-8 text-xs text-text-muted">
        Simple mess management for everyone
      </p>
    </div>
  );
}
