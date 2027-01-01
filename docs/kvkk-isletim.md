# KVKK işletim notları

## Uygulanan akış

Herkes /kvkk adresinden aydınlatma metnini görebilir. Oturum açan kullanıcı, güncel metin sürümünü henüz okuduğunu bildirmemişse /gizlilik-islemleri ekranına yönlendirilir. Bildirim sürümü ve zamanı kaydedilir. Bu kayıt açık rıza veya geçmiş işlemlere geriye dönük izin değildir. Yeni bir amaç ortaya çıkarsa işlem başlamadan önce ayrıca aydınlatma yapılmalıdır. Açık rıza gereken isteğe bağlı bir işlem eklenirse ayrı ve özgür bir seçim gerekir.

Kullanıcı hesap silme başvurusu oluşturabilir. Başvuru beklerken oyun hizmeti durur ve kullanıcı başvurusunu iptal edebilir. Başvuru kendiliğinden silme işlemi yapmaz. Veri sorumlusu başvuruyu düzenli olarak kontrol etmeli, kimliği ve talebi değerlendirmeli ve en geç 30 gün içinde yanıtlamalıdır. Kullanıcının diğer 11. madde hakları için e-posta başvuru yolu da açıktır.

## Başvuruyu sonuçlandırma

1. Derlenmiş sunucuda `node dist/scripts/managePrivacyRequests.js list` komutuyla bekleyen ve yanıtlanmamış başvuruları, son tarihlerini ve gecikme durumunu kontrol edin. Başvuru sahibine kayıtlı e-posta üzerinden yanıt verin. Silmeden önce yanıt için gereken iletişim bilgisini uygun şekilde yönetin.
2. Saklanması gereken verileri, ortak oturumları, karakterleri, serbest metinleri, dış hizmetleri ve yedekleri değerlendirin. Gerekli kişisel verileri ortak içerikten ayrıca kaldırın. Oturum devri için diğer üyelerle gerekli kararı alın. Yasal saklama gereği bulunan verileri otomatik silmeyin.
3. Hesabın silinmesine karar verildiyse aşağıdaki planı hazırlayın. Her sahip olunan oturum için mevcut bir üyeye devir veya açıkça değerlendirilmiş oturum silme kararı gerekir. Oturum silmek diğer üyelerin içeriklerini de siler.

```json
{
  "userId": "00000000-0000-4000-8000-000000000001",
  "transferSessions": {},
  "deleteSessions": [],
  "sharedContentReviewed": true
}
```

`transferSessions` anahtarları oturum kimliği, değerleri yeni yönetici kullanıcı kimliğidir. `deleteSessions` silinmesi onaylanmış oturum kimliklerini içerir. Örnek kimlikleri gerçek kayıtlarla değiştirin. Plan dosyasını herkese açık konumlara veya Git'e koymayın.

Sunucuda derlenmiş uygulama dizininde önce ön izleme çalıştırın.

```bash
node dist/scripts/processPrivacyDeletion.js /path/to/plan.json
node dist/scripts/processPrivacyDeletion.js /path/to/plan.json --apply
```

İkinci komut geri alınamaz. Kullanıcının karakterlerini ve açıkça seçilmiş oturumları siler, seçilen oturumları devreder ve hesabı kaldırır. Serbest metinlerde, dış hizmetlerde ve yedeklerde bulunan verileri kendiliğinden anonimleştirmez. Bu alanları ayrıca değerlendirin ve gereken işlemleri tamamlayın. İşlem kaydı kişisel hesap kimliği içermeden tutulur. Silme, yok etme ve anonimleştirme kayıtlarını yönetmelik gereği en az üç yıl saklayın. Başvuruya sonucu yazılı veya elektronik olarak bildirin.

Başvuru reddedilecekse, gerekçeyi değerlendirdikten sonra `node dist/scripts/managePrivacyRequests.js refuse <başvuru-id> "<gerekçe>"` komutunu çalıştırın. Yanıtı gerçekten ilettikten sonra `node dist/scripts/managePrivacyRequests.js responded <başvuru-id> --sent` ile bildirimi kaydedin. Komutlar e-posta göndermez. Silme sonrasında hesap bağlantısı kaldırılır. Başvuru kimliğini ve yanıt için gereken bilgileri işlem öncesinde uygun şekilde kaydedin. Başvuruya ilişkin işlemleri ve bildirimi ayrıca belgelendirin.

Canlı sistemde bu araçları yalnızca yetkili işletmeci çalıştırmalıdır. Henüz yayımlanmamış sürüm için önce Prisma migration dağıtılmalıdır. Her başvurunun incelenmesi ve yanıtlanması işletmecinin sorumluluğundadır.

## Yayından önce veri sorumlusunun tamamlaması gerekenler

- Veri sorumlusu kimliğini, iletişim adresini ve başvuru kanalının çalışmasını doğrulayın. Metindeki amaçları ve hukuki sebepleri fiili işlemlerle eşleştirin.
- Canlı barındırma, SMTP ve Google hizmetlerinin alıcılarını, ülkelerini ve veri akışlarını belirleyin. Yurt dışına düzenli aktarım varsa 6698 sayılı Kanun’un 9. maddesindeki uygun aktarım mekanizmasını sağlayın. Standart sözleşme kullanılıyorsa imzadan itibaren beş iş günü içinde Kuruma bildirin. Metne yazmak veya okundu kaydı almak aktarımı tek başına hukuka uygun yapmaz. Uygun mekanizma sağlanamıyorsa ilgili aktarımı durdurun ve alternatif hizmeti değerlendirin.
- Gerçek alıcıları ve aktarım bilgilerini /kvkk metnine işleyin. Saklama sürelerini, yedek döngüsünü ve silme süreçlerini belirleyin. Önceden yapılmış işlemler için ayrıca hukuki değerlendirme yapın.
- VERBİS yükümlülüğünü ve istisnaları faaliyetiniz açısından değerlendirin. İlgili kişi başvurularını, erişim yetkilerini ve olası ihlallere ilişkin bildirim süreçlerini organize edin. Hukukçu ile somut faaliyetlerinizi doğrulayın.
- Metin değiştiğinde sunucu tarafındaki `PRIVACY_NOTICE_VERSION` değerini ve metni birlikte güncelleyin. Önceki metin sürümlerini saklayın.

## Resmî kaynaklar

- [Aydınlatma yükümlülüğü](https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-)
- [Aydınlatma ve açık rıza ayrımı](https://www.kvkk.gov.tr/Icerik/5420/2018-90)
- [Yurt dışına aktarım](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim)
- [Silme, yok etme ve anonimleştirme yönetmeliği](https://www.kvkk.gov.tr/Icerik/5441/KISISEL-VERILERIN-SILINMESI-YOK-EDILMESI-VEYA-ANONIM-HALE-GETIRILMESI-HAKKINDA-YONETMELIK)
- [Başvuru usulleri](https://www.kvkk.gov.tr/Icerik/6938/Kurumumuza-Yapilan-Sikayetlerin-Usul-Sartlarina-Iliskin-Kamuoyu-Duyurusu)
