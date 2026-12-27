// Contact form: builds a pre-filled email addressed to the club and opens the visitor's email app.
// Static site, so nothing is sent from the server. The visitor presses send in their email app.
(function () {
  var CLUB_EMAIL = 'texasspeedboatracing@gmail.com';
  var form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var first = form.first.value.trim();
    var last = form.last.value.trim();
    var email = form.email.value.trim();
    var phone = form.phone.value.trim() || 'not given';
    var message = form.message.value.trim();

    var subject = 'Website contact: ' + first + ' ' + last;
    var body = 'Name: ' + first + ' ' + last + '\n' +
               'Email: ' + email + '\n' +
               'Phone: ' + phone + '\n\n' +
               message;

    window.location.href = 'mailto:' + CLUB_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });
})();
