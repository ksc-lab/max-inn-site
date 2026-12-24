const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const formMessage = contactForm.querySelector('#form-message');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const topic = new URLSearchParams(location.search).get('topic');
  const topicSelect = contactForm.elements.namedItem('topic');

  if (topic && topicSelect && Array.from(topicSelect.options).some(option => option.value === topic)) {
    topicSelect.value = topic;
  }

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitButton.disabled) return;

    const fields = new FormData(contactForm);
    if (String(fields.get('website') || '').trim()) {
      formMessage.textContent = '상담 요청 접수를 확인할 수 없음.';
      return;
    }

    submitButton.disabled = true;
    formMessage.textContent = '상담 요청을 전송 중임.';
    try {
      await fetch(contactForm.action, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams(fields),
        credentials: 'omit',
        redirect: 'follow',
      });
      contactForm.reset();
      formMessage.textContent = '전송 요청을 보냈음. 시트에 기록되고 알림 메일이 도착했는지 확인해 주세요.';
    } catch {
      formMessage.textContent = '전송에 실패했음. 잠시 후 다시 시도하거나 이메일로 문의해 주세요.';
    } finally {
      submitButton.disabled = false;
    }
  });
}
