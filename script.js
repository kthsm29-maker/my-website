document.addEventListener('DOMContentLoaded', () => {
    /* 
     * Intersection Observerを使用したスクロールアニメーション
     * 画面内に要素が入ったら is-visible クラスを付与してアニメーションさせる
     */
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // 要素が15%見えたら発火
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 要素が画面に入った
                entry.target.classList.add('is-visible');
                // 一度表示されたら監視を解除する（一回だけアニメーションさせる場合）
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    /*
     * スムーススクロール（補完処理）
     * CSSの scroll-behavior: smooth に対応していないブラウザ向けなど
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* お問い合わせフォームの送信処理 (モック) */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // 実際の画面遷移を防ぐ
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const formMessage = document.getElementById('form-message');
            
            // 送信中の状態に変更
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '送信中...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // 擬似的な通信遅延（1.5秒後に完了）
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                
                // 成功メッセージ表示
                formMessage.textContent = 'お問い合わせを受け付けました。ありがとうございます！';
                formMessage.style.display = 'block';
                
                // フォーム内をクリア
                contactForm.reset();
                
                // 5秒後にメッセージを消す
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }
});
