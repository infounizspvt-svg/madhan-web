const adminEmail = 'velumadhan471@gmail.com';
const emailJsService = 'YOUR_SERVICE_ID';
const emailJsTemplate = 'YOUR_TEMPLATE_ID';
const emailJsPublicKey = 'YOUR_PUBLIC_KEY';

window.onload = () => {
  if (window.emailjs && emailJsPublicKey && !emailJsPublicKey.includes('YOUR_')) {
    emailjs.init(emailJsPublicKey);
  }
};

function handleDownload(button) {
  const fileName = button.dataset.filename;
  const fileUrl = button.dataset.fileurl;
  const fileLink = location.origin + '/' + fileUrl;
  const downloadTime = new Date().toLocaleString();
  const userAgent = navigator.userAgent;
  const payload = {
    fileName,
    fileUrl: fileLink,
    downloadTime,
    userAgent,
  };

  showModal('Preparing your download...', `File: ${fileName}`);
  sendDownloadNotification(payload)
    .then(() => {
      showToast(`Notification sent to admin for ${fileName}`);
      triggerDownload(fileUrl, fileName);
      updateModal('Download ready', `A notification was sent to ${adminEmail}.`);
    })
    .catch((error) => {
      console.error(error);
      showToast('Notification service not configured. Using fallback mail link.', true);
      openMailFallback(payload);
      triggerDownload(fileUrl, fileName);
      updateModal('Download ready', 'You may need to complete the notification via your email client.');
    });
}

function sendDownloadNotification({ fileName, fileUrl, downloadTime, userAgent }) {
  if (!window.emailjs || !emailJsService || emailJsService.includes('YOUR_') || !emailJsTemplate || emailJsTemplate.includes('YOUR_') || !emailJsPublicKey || emailJsPublicKey.includes('YOUR_')) {
    return Promise.reject(new Error('EmailJS is not configured.'));
  }

  return emailjs.send(emailJsService, emailJsTemplate, {
    admin_email: adminEmail,
    download_filename: fileName,
    download_url: fileUrl,
    download_time: downloadTime,
    user_agent: userAgent,
  });
}

function openMailFallback({ fileName, fileUrl, downloadTime, userAgent }) {
  const subject = encodeURIComponent(`Download notification: ${fileName}`);
  const body = encodeURIComponent(
    `A file has been downloaded from the website:%0D%0A%0D%0A` +
      `File: ${fileName}%0D%0A` +
      `URL: ${fileUrl}%0D%0A` +
      `Time: ${downloadTime}%0D%0A` +
      `User Agent: ${userAgent}%0D%0A`
  );
  window.location.href = `mailto:${adminEmail}?subject=${subject}&body=${body}`;
}

function triggerDownload(fileUrl, fileName) {
  const anchor = document.createElement('a');
  anchor.href = fileUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

function showToast(message, isError = false) {
  const toast = document.createElement('div');
  toast.className = `toast${isError ? ' error' : ''}`;
  toast.textContent = message;
  document.getElementById('toastContainer').appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

function showModal(message, detail) {
  const modal = document.getElementById('downloadModal');
  modal.classList.add('active');
  document.getElementById('modalMessage').textContent = message;
  document.getElementById('modalDetail').textContent = detail;
}

function updateModal(title, detail) {
  document.getElementById('downloadModal').querySelector('h3').textContent = title;
  document.getElementById('modalDetail').textContent = detail;
}

function closeModal() {
  document.getElementById('downloadModal').classList.remove('active');
}

function submitContactForm(event) {
  event.preventDefault();
  showToast('Message received. We will contact you within 24 hours.');
  event.target.reset();
}

function animateNumbers() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    let current = 0;
    const step = Math.max(target / 100, 1);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(interval);
      } else {
        counter.textContent = Math.floor(current);
      }
    }, 20);
  });
}
