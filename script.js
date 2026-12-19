// Each gallery item pairs a local photo with a descriptive caption and alt text.
const galleryItems = [
  ['bear-stripes.jpg', 'Bear & stripes', 'Pink, white, and brown striped and polka-dot nails with bear details'],
  ['bunny-bows.jpg', 'Bunny bows', 'Sheer pink glitter nails with white bunnies, bows, and flowers'],
  ['pastel-bunnies.jpg', 'Pastel bunnies', 'Pastel green and pink French tips with white bunny details'],
  ['pink-gingham.jpg', 'Pink gingham', 'Pink and brown nails with gingham, hearts, bows, and character art'],
  ['chocolate-florals.jpg', 'Chocolate florals', 'Brown and cream French tips with flowers and tortoiseshell accents'],
  ['polka-dot-bows.jpg', 'Polka dots & bows', 'White and pink pointed nails with black polka dots, plaid, and bows']
];
const gallery = document.querySelector('#gallery-grid');
galleryItems.forEach(([file, name, description]) => {
  const figure = document.createElement('figure');
  figure.className = 'gallery-card';
  const photo = document.createElement('img');
  photo.className = 'gallery-img';
  photo.src = `assets/nails/${file}`;
  photo.alt = description;
  photo.loading = 'lazy';
  const caption = document.createElement('figcaption');
  caption.textContent = name;
  figure.append(photo, caption);
  gallery.append(figure);
});

// One shared menu keeps the displayed prices and booking choices in sync.
const services = [
  { name: 'Acrylic Full Set', price: 65, minutes: 120 },
  { name: 'Acrylic Fill-In', price: 45, minutes: 90 },
  { name: 'Gel Manicure', price: 35, minutes: 60 },
  { name: 'Freestyle Set', price: 85, minutes: 150 },
  { name: 'Soak Off', price: 20, minutes: 30 }
];
const serviceList = document.querySelector('#service-list');
const serviceSelect = document.querySelector('#service');
services.forEach((service) => {
  const item = document.createElement('article');
  item.className = 'service-item';
  const name = document.createElement('h3');
  name.textContent = service.name;
  const details = document.createElement('p');
  details.textContent = `${service.minutes} minutes`;
  const price = document.createElement('strong');
  price.textContent = `$${service.price}`;
  const info = document.createElement('div');
  info.append(name, details);
  item.append(info, price);
  serviceList.append(item);
  const option = document.createElement('option');
  option.value = service.name;
  option.textContent = `${service.name} — $${service.price} · ${service.minutes} minutes`;
  serviceSelect.append(option);
});
