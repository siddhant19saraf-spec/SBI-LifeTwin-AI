"use client";

import { useEffect, useRef, useState } from "react";
import QRCodeLib from "qrcode";
import { Download, GitFork, Globe, Mail } from "lucide-react";

const LIVE_URL = "https://sbi-lifetwin.vercel.app";
const GITHUB_URL = "https://github.com/siddhant19saraf-spec/SBI-LifeTwin-AI";
const CONTACT_EMAIL = "siddhant.saraf@jnect.ac.in";

export default function QRCodeDisplay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [downloadUrl, setDownloadUrl] = useState("");

  useEffect(() => {
    if (canvasRef.current) {
      QRCodeLib.toCanvas(canvasRef.current, LIVE_URL, {
        width: 200,
        margin: 2,
        color: {
          dark: "#081A3A",
          light: "#FFFFFF",
        },
      });
      QRCodeLib.toDataURL(LIVE_URL, {
        width: 400,
        margin: 2,
        color: {
          dark: "#081A3A",
          light: "#FFFFFF",
        },
      }).then(setDownloadUrl);
    }
  }, []);

  const handleDownloadPNG = () => {
    if (downloadUrl) {
      const link = document.createElement("a");
      link.download = "sbi-lifetwin-qr-code.png";
      link.href = downloadUrl;
      link.click();
    }
  };

  const handleDownloadSVG = () => {
    QRCodeLib.toString(LIVE_URL, {
      type: "svg",
      width: 400,
      margin: 2,
      color: {
        dark: "#081A3A",
        light: "#FFFFFF",
      },
    }).then((svg) => {
      const blob = new Blob([svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = "sbi-lifetwin-qr-code.svg";
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    });
  };

  return (
    <div className="premium-card p-8 text-center max-w-md mx-auto">
      <h3 className="text-lg font-bold text-navy dark:text-white mb-2">
        Scan to Experience SBI LifeTwin AI
      </h3>
      <p className="text-sm text-muted-foreground mb-6">
        Open the live demo on your phone
      </p>
      <div className="flex justify-center mb-4">
        <canvas ref={canvasRef} className="rounded-xl shadow-lg" />
      </div>
      <div className="space-y-2 mb-6 text-sm">
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Globe className="w-4 h-4 text-sbi" />
          <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-sbi transition-colors">
            {LIVE_URL}
          </a>
        </div>
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <GitFork className="w-4 h-4" />
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-sbi transition-colors">
            GitHub Repository
          </a>
        </div>
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Mail className="w-4 h-4 text-gold" />
          <span>{CONTACT_EMAIL}</span>
        </div>
      </div>
      <div className="flex gap-3 justify-center">
        <button
          onClick={handleDownloadPNG}
          className="inline-flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-xl text-sm font-medium hover:bg-navy-light transition-colors"
        >
          <Download className="w-4 h-4" />
          Download PNG
        </button>
        <button
          onClick={handleDownloadSVG}
          className="inline-flex items-center gap-2 px-4 py-2 border border-navy dark:border-white/20 text-navy dark:text-white rounded-xl text-sm font-medium hover:bg-navy/5 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download SVG
        </button>
      </div>
    </div>
  );
}
