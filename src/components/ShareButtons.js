"use client";

import {
  FacebookShareButton,
  TwitterShareButton,
  LinkedinShareButton,
  WhatsappShareButton,
  FacebookIcon,
  TwitterIcon,
  LinkedinIcon,
  WhatsappIcon,
  
} from 'react-share';

export default function ShareButtons({ url, title, description }) {
  return (
    <div className="flex items-center gap-4 mt-6 justify-center md:justify-start">
      <p className="text-sm text-slate-500 mr-2">Bagikan:</p>

      <FacebookShareButton url={url} quote={title} hashtag="#WebDev #Portfolio">
        <FacebookIcon size={32} round />
      </FacebookShareButton>

      <TwitterShareButton url={url} title={title}>
        <TwitterIcon size={32} round />
      </TwitterShareButton>

      <LinkedinShareButton url={url} title={title} summary={description}>
        <LinkedinIcon size={32} round />
      </LinkedinShareButton>

      <WhatsappShareButton url={url} title={title}>
        <WhatsappIcon size={32} round />
      </WhatsappShareButton>

      {/* Tambah kalau perlu: TelegramShareButton, RedditShareButton, dll */}
    </div>
  );
}