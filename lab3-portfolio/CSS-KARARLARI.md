# CSS Kararları

## 1. Breakpoint Seçimi
- 640px ve 1024px breakpoint'lerini seçtim.
- 640px altında içerik tek sütuna düşüyor, navigasyon dikey yığılıyor.
- 1024px üzerinde içerik max 1200px ile sınırlandırılıyor, proje kartları 3 sütuna geçiyor.

## 2. Layout Tercihleri
- Header için Flexbox seçtim çünkü tek boyutlu (yatay) bir düzen — isim sola, menü sağa.
- Proje kartları için Grid seçtim çünkü iki boyutlu ızgara düzeni gerekiyordu.
- auto-fit kullandım çünkü boş sütunları daraltıp mevcut kartların genişlemesini istedim.

## 3. Design Tokens
- Mavi tonlarını ana renk olarak seçtim, profesyonel ve sade duruyorlar.
- Spacing skalasını rem ile tanımladım, piksel kullanmadım.
- Fluid typography için clamp() kullandım, media query yazmadan font boyutları ekrana göre ölçekleniyor.

## 4. Responsive Stratejiler
- Mobile-first yaklaşım uyguladım, önce mobil için yazdım sonra min-width ile büyük ekranlara genişlettim.
- Header, about bölümü ve navigasyon breakpoint'lerde değişiyor.
- Görseller max-width: 100% ile responsive yapıldı.