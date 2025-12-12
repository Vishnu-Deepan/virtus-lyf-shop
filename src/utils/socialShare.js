// Social sharing utilities
export const shareToWhatsApp = (text, url) => {
  const message = encodeURIComponent(`${text} ${url}`);
  window.open(`https://wa.me/?text=${message}`, "_blank");
};

export const shareToInstagram = (imageUrl, caption) => {
  // Instagram doesn't support direct sharing via URL, so we copy to clipboard
  const text = `${caption}\n\nCheck out Virtus Lyf: https://virtuslyf.com`;
  navigator.clipboard.writeText(text).then(() => {
    alert("Content copied! Paste it in your Instagram post.");
    window.open("https://www.instagram.com/", "_blank");
  });
};

export const shareToFacebook = (url, quote) => {
  const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(quote)}`;
  window.open(shareUrl, "_blank", "width=600,height=400");
};

export const shareToTwitter = (text, url) => {
  const tweetText = encodeURIComponent(`${text} ${url}`);
  window.open(`https://twitter.com/intent/tweet?text=${tweetText}`, "_blank", "width=600,height=400");
};

export const copyLink = (url) => {
  navigator.clipboard.writeText(url).then(() => {
    alert("Link copied to clipboard!");
  });
};

