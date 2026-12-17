// Central place for all contact details. Edit here and the whole site updates.
export const site = {
  name: 'Alpha-pe Solutions',
  legalName: 'Alpha Pay Solutions',
  email: 'tamanna.grover@growarthcapita.com',
  address: 'C-89, Sector 2, Noida – 201301',
  hr: [
    { name: 'Amrita', role: 'HR Executive', phone: '+918860255379', display: '+91 88602 55379' },
    { name: 'Tamanna', role: 'HR Executive', phone: '+918750133158', display: '+91 87501 33158' },
  ],
  // Customer loan enquiries on the Loans page open WhatsApp on this number. Change it to your sales number.
  salesWhatsapp: '918860255379',
};

export const digits = (n) => n.replace(/\D/g, '');
export const wa = (num, text = '') => `https://wa.me/${digits(num)}?text=${encodeURIComponent(text)}`;
export const tel = (num) => `tel:${num}`;
export const mailto = (subject = '', body = '') =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
