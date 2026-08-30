import { Injectable } from '@angular/core';
import { ToastService } from './toast.service';
import { LanguageService } from './language.service';

@Injectable({
  providedIn: 'root'
})
export class ShareService {
  constructor(
    private toastService: ToastService,
    private languageService: LanguageService
  ) {}

  async shareInvitation(): Promise<void> {
    const isTamil = this.languageService.isTamil();
    const shareTitle = isTamil
      ? 'Er. I. முஹம்மது அஸ்லம் பாவா & Er. A. சுமையா முனவரா | நிக்காஹ் அழைப்பிதழ்'
      : 'Nikah Invitation — Er. I. Mohamed Aslam Bava & Er. A. Sumaiya Munavara';

    const shareText = isTamil
      ? 'எல்லாம் வல்ல அல்லாஹ்வின் பேரருளால் நடைபெறும் முஹம்மது அஸ்லம் பாவா & சுமையா முனவரா ஆகியோரின் புனித நிக்காஹ் திருமண நன்மங்கல விழாவிற்கு அன்புடன் அழைக்கின்றோம். நாள்: 29 நவம்பர் 2026, இடம்: ராஜபிரபா மஹால், மதுரை.'
      : 'With the blessings of Allah, we cordially invite you to the Nikah of Er. I. Mohamed Aslam Bava & Er. A. Sumaiya Munavara on Sunday, 29 November 2026 at Raja Prabha Mahal, Madurai.';

    const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://aslam-sumaiya-wedding.vercel.app/';

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl
        });
        return;
      } catch (err: any) {
        // If user aborted share, do nothing. Otherwise fallback to clipboard
        if (err.name === 'AbortError') {
          return;
        }
      }
    }

    // Fallback: Copy to clipboard
    this.copyToClipboard(shareUrl);
  }

  async copyToClipboard(text: string, customSuccessMessage?: string): Promise<void> {
    const isTamil = this.languageService.isTamil();
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }

      const msg = customSuccessMessage || (isTamil ? 'அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது ♥' : 'Invitation link copied to clipboard ♥');
      this.toastService.show(msg, '✨');
    } catch {
      this.toastService.show(isTamil ? 'நகலெடுப்பதில் சிக்கல் ஏற்பட்டது' : 'Unable to copy link', '⚠️');
    }
  }
}
