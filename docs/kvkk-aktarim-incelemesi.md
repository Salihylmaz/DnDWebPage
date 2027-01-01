# Yurt dışı aktarım incelemesi

İnceleme tarihi 1 Ocak 2027. Canlı sağlayıcı sözleşmeleri ve sunucu paneli bu çalışma alanında mevcut değildir. Aşağıdaki sonuçlar canlı sistemin uygunluğunu teyit etmez.

| Hizmet | Doğrulanan | Açık kalan |
| --- | --- | --- |
| Google Identity Services | Google ile girişte profil bilgisi paylaşımı kullanılıyor. Google, küresel sunucular kullandığını bildiriyor. | Fiili alıcı tüzel kişi, aktarım yönleri ve bu entegrasyonu kapsayan imzalı KVKK güvencesi doğrulanmadı. |
| Barındırma | Proje Docker Compose ile VPS üzerinde çalışacak şekilde belgelenmiş. | VPS firması, veri merkezi ülkesi, yedeklerin konumu ve sözleşme bilinmiyor. |
| E-posta | Uygulama doğrulama iletilerini SMTP üzerinden gönderiyor. | Canlı SMTP sağlayıcısı ve işleme ülkeleri bilinmiyor. Yerel geliştirme ayarları canlı ortamı kanıtlamaz. |

Google Cloud veri işleme ekinin Türkiye bölümünde, uygun müşterilere sunulan Türk standart sözleşmeleri için koşullar açıklanır. Bu ekin Google ile giriş hizmetini kapsadığı veya bu proje adına kabul edildiği doğrulanmadı. Google hesabıyla girişteki kullanıcı izni KVKK madde 9 aktarım güvencesinin yerine geçmez.

## İşletim adımları

Canlı sunucuda yetkili işletmeci, yeni sürüm yayımlandıktan sonra aşağıdaki salt okunur komutla yapılandırılmış SMTP sunucusunu ve Google girişinin etkinliğini görebilir.

```bash
docker compose -f docker-compose.prod.yml exec server node dist/scripts/privacyInventory.js
```

VPS ve yedek sağlayıcısını fatura veya sağlayıcı panelinden doğrulayın. SMTP sunucusu bir aracıysa onun veri işleyenlerini ve ülkelerini de doğrulayın. Google hizmetinin sözleşme kapsamını ve taraflarını sağlayıcıdan teyit edin.

Her aktarım için veri kategorilerini, alıcıyı, ülkeyi, amacı, hukuki işleme şartını ve aktarım mekanizmasını kaydedin. Yeterlilik kararı veya uygun güvence yoksa arızi istisnaları düzenli hizmetlere otomatik uygulamayın. Standart sözleşme kullanılacaksa uygun taraf tipini seçin, yetkili kişilerce imzalatın ve imzadan itibaren beş iş günü içinde Kuruma bildirin. İmzalı nüshayı ve bildirim alındısını saklayın.

Koşullar doğrulanamıyorsa ilgili aktarımı sürdürmeden önce veri sorumlusu ve hukukçu ile durdurma veya uygun sağlayıcıya geçiş kararı alın. Doğrulanmış alıcı ve amaç bilgilerini aydınlatma metnine işleyip sürümünü artırın. Bu işlemler tamamlanmadan tam uyum beyanı yapılmamalı.

## Kaynaklar

- [KVKK yurt dışına aktarım](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim)
- [KVKK aktarım rehberi](https://www.kvkk.gov.tr/Icerik/8143/Kisisel-Verilerin-Yurt-Disina-Aktarilmasi-Rehberi)
- [Standart sözleşmelerin bildirimi](https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu)
- [Google Identity Services](https://developers.google.com/identity/gsi/web/guides/overview)
- [Google gizlilik politikası](https://policies.google.com/privacy?hl=tr)
- [Google Cloud veri işleme eki](https://cloud.google.com/terms/data-processing-addendum)
