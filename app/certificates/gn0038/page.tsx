"use client";

import Image from "next/image";
import { useState } from "react";

export default function CertificateVerification() {
  const [copied, setCopied] = useState(false);

  const certificateData = {
    recipientName: "Satyam Kumar",
    certificateId: "GN0038",
    program: "Internship Program",
    duration: "2 months",
    startDate: "December 2025",
    endDate: "January 2026",
    issuedDate: "January 2026",
    issuer: "Sochil Creations PVT. LTD.",
    status: "verified",
  };

  const handleDownloadPDF = () => {
    // Open the certificate image in a new tab for download
    const link = document.createElement("a");
    link.href = "/gn0038.png";
    link.download = `${certificateData.recipientName.replace(" ", "_")}_Certificate_${certificateData.certificateId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const shareData = {
      title: `${certificateData.recipientName}'s Internship Certificate`,
      text: `Check out ${certificateData.recipientName}'s verified internship certificate from ${certificateData.issuer}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled or error occurred
        console.log("Share cancelled or failed");
      }
    } else {
      // Fallback: copy link to clipboard
      handleCopyLink();
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Failed to copy link");
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="text-center mb-12">
        {/* Verified Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium">Verified Certificate</span>
          </div>
        </div>

        {/* Certificate Title */}
        <h1 className="bg-gradient-to-br from-text-primary to-text-secondary bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl mb-4">
          {certificateData.recipientName}&apos;s Certificate
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
          This certificate has been verified as authentic and was issued by{" "}
          {certificateData.issuer}. View the complete certificate details below.
        </p>
      </section>

      {/* Quick Info Cards */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-card rounded-xl p-4 border border-card-border hover:border-primary/30 transition-colors">
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-1">
            Program
          </p>
          <p className="font-semibold text-text-primary text-sm">
            Internship Program
          </p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-card-border hover:border-primary/30 transition-colors">
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-1">
            Duration
          </p>
          <p className="font-semibold text-text-primary text-sm">
            {certificateData.duration}
          </p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-card-border hover:border-primary/30 transition-colors">
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-1">
            Completed
          </p>
          <p className="font-semibold text-text-primary text-sm">
            {certificateData.endDate}
          </p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-card-border hover:border-primary/30 transition-colors">
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-1">
            Certificate ID
          </p>
          <p className="font-semibold text-primary text-sm">
            {certificateData.certificateId}
          </p>
        </div>
      </section>

      {/* Certificate Details Section */}
      <section className="bg-card rounded-2xl border border-card-border overflow-hidden mb-12">
        <div className="bg-background-secondary px-6 py-4 border-b border-card-border">
          <h2 className="text-xl font-bold text-text-primary">
            Certificate Details
          </h2>
          <p className="text-sm text-zinc-500">
            Official certificate issued by {certificateData.issuer}
          </p>
        </div>

        {/* Certificate Image */}
        <div className="p-6 bg-background-secondary/50">
          <div className="relative rounded-xl overflow-hidden border border-card-border shadow-2xl">
            <Image
              src="/gn0038.png"
              alt={`Internship Certificate for ${certificateData.recipientName}`}
              width={1024}
              height={724}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </section>

      {/* Certificate Actions */}
      <section className="bg-card rounded-2xl border border-card-border p-6 mb-12">
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-text-primary mb-2">
            Certificate Actions
          </h3>
          <p className="text-zinc-500">
            Download, share, or showcase your achievement
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-light transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-card border border-card-border text-text-secondary px-6 py-3 rounded-xl font-medium hover:border-primary/50 hover:text-primary transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Print
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-2 bg-card border border-card-border text-text-secondary px-6 py-3 rounded-xl font-medium hover:border-primary/50 hover:text-primary transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
              />
            </svg>
            Share
          </button>
          <button
            onClick={handleCopyLink}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
              copied
                ? "bg-primary/20 border border-primary text-primary"
                : "bg-card border border-card-border text-text-secondary hover:border-primary/50 hover:text-primary"
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {copied ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              )}
            </svg>
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-zinc-500 pt-4 border-t border-card-border">
          <div>
            <span className="text-zinc-600">Program:</span>
            <span className="ml-2 text-text-secondary font-medium">
              {certificateData.program}
            </span>
          </div>
          <div>
            <span className="text-zinc-600">Duration:</span>
            <span className="ml-2 text-text-secondary font-medium">
              {certificateData.duration}
            </span>
          </div>
          <div>
            <span className="text-zinc-600">Certificate ID:</span>
            <span className="ml-2 text-primary font-medium">
              {certificateData.certificateId}
            </span>
          </div>
        </div>
      </section>

      {/* About This Certificate */}
      <section className="bg-card rounded-2xl border border-card-border p-8">
        <h3 className="text-xl font-bold text-text-primary text-center mb-8">
          About This Certificate
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-text-primary mb-2">
              Digitally Secured
            </h4>
            <p className="text-sm text-zinc-500">
              Protected with advanced security measures
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-text-primary mb-2">
              Instantly Verifiable
            </h4>
            <p className="text-sm text-zinc-500">
              Verify authenticity in seconds
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-text-primary mb-2">
              Industry Recognized
            </h4>
            <p className="text-sm text-zinc-500">
              Accepted by employers worldwide
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
