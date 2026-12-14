import type { Metadata } from "next";

const defaultDescription =
  "Compare AMD Instinct, Radeon, and NVIDIA GPUs on Llama 3, DeepSeek, Stable Diffusion, PyTorch training, and vLLM serving.";

export function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export function sharedOpenGraph(): Metadata["openGraph"] {
  const url = siteUrl();
  return {
    type: "website",
    locale: "en_US",
    url,
    siteName: "ROCm Benchmark Hub",
    title: "ROCm Benchmark Hub",
    description: defaultDescription,
    images: [
      {
        url: `${url}/og-homepage.png`,
        width: 1280,
        height: 800,
        alt: "ROCm Benchmark Hub home page",
      },
    ],
  };
}

export function sharedTwitter(): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    title: "ROCm Benchmark Hub",
    description: defaultDescription,
    images: [`${siteUrl()}/og-homepage.png`],
  };
}