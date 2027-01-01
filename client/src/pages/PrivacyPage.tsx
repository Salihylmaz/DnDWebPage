import { Link } from 'react-router-dom';

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-gray-300">
      <Link to="/" className="text-sm text-dragon-400 underline">Ana sayfaya dön</Link>
      <PrivacyContent />
    </main>
  );
}

export function PrivacyContent() {
  return (
      <article className="card mt-6 space-y-6 leading-relaxed">
        <header>
          <p className="text-sm text-gray-400">DnD Session Manager</p>
          <h1 className="mt-2 text-2xl font-bold text-white">KVKK Aydınlatma Metni ve Gizlilik</h1>
          <p className="mt-1 text-sm text-gray-400">Sürüm 2027-01-01.2</p>
        </header>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Veri sorumlusu</h2>
          <p>Veri sorumlusu Salih Yılmaz’dır. Kişisel verilerinizle ilgili başvurularınızı
            {' '}<a className="text-dragon-400 underline" href="mailto:yilmazs722@gmail.com">yilmazs722@gmail.com</a>
            {' '}adresine iletebilirsiniz.</p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">İşlenen veriler ve toplama yöntemi</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Kayıt formu üzerinden ad veya görünen ad, e-posta adresi ve parola alınır. Parola sunucuda özetlenmiş biçimde saklanır.</li>
            <li>Google ile devam ettiğinizde Google’dan hesap kimliği, e-posta adresi ve görünen ad alınarak hesabınızla ilişkilendirilir. Google hesabınızın parolasını uygulamaya vermeniz gerekmez.</li>
            <li>Siteyi kullanırken oluşturduğunuz oturumlar, üyelikler, karakterler, oyun notları ve diğer oyun içerikleri işlenir. Oturumun sürdürülmesi için tarayıcıda oturum çerezi kullanılır.</li>
          </ul>
          <p className="mt-2">Veriler kayıt ve giriş ekranları, Google giriş bileşeni ve site içindeki işlemler aracılığıyla elektronik ortamda elde edilir.</p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Amaçlar ve hukuki sebepler</h2>
          <p>Hesap bilgileriniz ve oyun içerikleriniz, üyelik oluşturmak, giriş yapmanızı sağlamak ve grup oturumu hizmetini sunmak için işlenir. Bu işlemler, 6698 sayılı Kanun’un 5/2(c) maddesi kapsamında sözleşmenin kurulması veya ifası için gerekli olmalarına dayanır.</p>
          <p className="mt-2">Hizmetin işleyişini sürdürmek ve kötüye kullanımı önlemek için gerekli teknik işlem verileri, temel hak ve özgürlüklerinize zarar vermemek kaydıyla 5/2(f) kapsamındaki meşru menfaate dayanılarak işlenebilir. Hukuki yükümlülük gerektiğinde 5/2(ç) uygulanır.</p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Paylaşım ve yurt dışı</h2>
          <p>Oturumda paylaştığınız oyun içerikleri ve görünen adınız, ilgili oturumun yöneticisi ve üyelerine hizmetin sunulması amacıyla gösterilebilir. Google ile girişte kimlik doğrulama için Google hizmeti kullanılır. E-posta doğrulama mesajları ve uygulamanın barındırılması için ilgili hizmet sağlayıcıları verileri hizmetin sunulması amacıyla işleyebilir.</p>
          <p className="mt-2">Google hizmetinin kullanımı ve barındırma veya e-posta sağlayıcısının konumu nedeniyle yurt dışına aktarım söz konusu olabilir. Böyle bir aktarım için Kanun’un 9. maddesindeki koşulların ayrıca sağlanması gerekir. Google’ın veri uygulamaları hakkında <a className="text-dragon-400 underline" href="https://policies.google.com/privacy">Google Gizlilik Politikası</a> incelenebilir.</p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Saklama ve haklarınız</h2>
          <p>Veriler, hizmetin sunulması için gerekli süreyle ve varsa yasal saklama yükümlülükleriyle sınırlı olarak işlenir. İşleme sebepleri ortadan kalktığında Kanun’un 7. maddesi uyarınca silinmesi, yok edilmesi veya anonim hâle getirilmesi gerekir.</p>
          <p className="mt-2">Kanun’un 11. maddesi uyarınca verilerinizin işlenip işlenmediğini ve işlenmişse buna ilişkin bilgileri öğrenebilir, amaçlarını ve yurt içi veya yurt dışındaki alıcıları sorabilirsiniz. Eksik veya yanlış verilerin düzeltilmesini, koşulları varsa silinmesini ya da yok edilmesini ve bu işlemlerin alıcılara bildirilmesini isteyebilirsiniz. Yalnızca otomatik analiz sonucu aleyhinize oluşan sonuçlara itiraz edebilir ve hukuka aykırı işlemeden doğan zararınızın giderilmesini talep edebilirsiniz.</p>
          <p className="mt-2">Başvurunuzu sistemde kayıtlı e-posta adresinizden, adınız, soyadınız, iletişim bilgileriniz ve talebinizle birlikte yukarıdaki adrese iletebilirsiniz. Başvurular, mevzuattaki usule göre en geç 30 gün içinde sonuçlandırılır. Hesabınızdan da silme başvurusu oluşturabilirsiniz.</p>
        </section>
      </article>
  );
}
