// Все ролики сайта. Чтобы добавить ролик — скопируй строку и поменяй поля.
// category: 'Commercials' | 'Documentary' | 'Animation' | 'Film'
// featured: номер в блоке Featured (1–6) или null
// video: { type: 'drive' | 'kinescope' | 'youtube' | 'vimeo', id: '...' } или null
// thumb: путь к обложке, например 'assets/thumbs/yandex-ultima.jpg', или null
window.WORKS = [
  { title: 'Yandex Ultima', director: 'Lorenzo Gironi', dop: 'Alessandro Ubaldi', production: 'Stink', category: 'Commercials', featured: 1, video: null, thumb: null },
  { title: 'MTS', director: 'Vladimir Beck', dop: 'Ksenia Sereda', production: 'Stink', category: 'Commercials', featured: 2, video: null, thumb: null },
  { title: 'Adrenaline Rush', director: 'Rob Chiu', dop: 'Matias Boucard', production: 'Stink', category: 'Commercials', featured: 3, video: null, thumb: null },
  { title: 'Bakcell', director: 'Marco Bellone & Giovanni Consonni', dop: 'Luca Costantini', production: 'Martini Shot', category: 'Commercials', featured: 4, video: null, thumb: null },
  { title: 'Sberbank Feb 23', director: 'Alexander Soloviev', dop: 'Igor Grinyakin', production: 'Stink', category: 'Documentary', featured: 5, video: null, thumb: null },
  { title: 'Sber Zvuk', director: 'Alexey Platonov', dop: 'Nadya Stepanova (art dir)', production: 'Lastik', category: 'Animation', featured: 6, video: null, thumb: null },

  { title: 'Intel', director: 'Alexey Krupnik', dop: 'Denis Firstov', production: 'Stereotactic', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Sberbank', director: 'Kirill Novikov', dop: 'Andrey Mayka', production: 'Stink', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Sberbank E-Apteka', director: 'Lastik', dop: 'Volodya Shiyan', production: 'Zebra Hero', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'M-Video', director: 'Ilya Cherepitsa', dop: 'David Khaiznikov', production: 'Stink', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'MTS Smart University', director: 'Vladimir Beck', dop: 'Dasha Grafova', production: 'Stink', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'MTS Security', director: 'Ilya Soloviev', dop: 'Ivan Solomatin', production: 'Stink', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'GazPromBank', director: 'Tigran Bezhanov', dop: 'Marat Adelshin', production: 'Fresh Production', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Tinkoff Mobile', director: 'Lena Tsodykovskaya', dop: 'Igor Grinyakin', production: 'Zebra Hero', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Visa + UniCredit Bank', director: 'Vitaly Shepelev', dop: 'Mikhail Khasaya', production: 'Stink', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Complivit', director: 'Nick Sawyer', dop: 'Nick Sawyer', production: 'Metrafilms', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'ZEWA', director: 'Kirill Kulagin', dop: 'Artem Zamashnoy', production: 'Stink', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Alfa Bank', director: 'Artemy Ortus', dop: 'Konstantin Mazov', production: 'ASAP', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Samsung Galaxy A', director: 'Alexander Soloviev', dop: 'Yasia Skrynnikova', production: 'Focus Films', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Egor Creed — You Are My Galaxy', director: 'Sergey Shubin', dop: 'Vladimir Ushakov', production: 'Focus Films', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Ravon', director: 'Nigel Simpkiss', dop: 'Andrew Boulter', production: 'Focus Films', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Beeline', director: 'Alexander Soloviev', dop: 'Mikhail Khasaya', production: 'Metrafilms', category: 'Commercials', featured: null, video: { type: 'drive', id: '1l0s1CesogFscifqVtFoo-riv0HfebQqi' }, thumb: null },
  { title: 'Kaspersky', director: 'Artur Miroshnichenko', dop: 'Konstantin Silakov', production: 'Bake House', category: 'Commercials', featured: null, video: null, thumb: null },

  { title: 'Beru Back to School', director: 'Kirill Kulagin', dop: 'Artem Sadovnikov', production: 'Stink', category: 'Documentary', featured: null, video: null, thumb: null },

  { title: 'Volkovskaya Brewery', director: 'Alexey Platonov', dop: 'Nikolay Shikhachevsky (lead animator)', production: 'Lastik', category: 'Animation', featured: null, video: null, thumb: null },
  { title: 'R.O.C.S.', director: 'Alexey Platonov', dop: 'Nadya Stepanova (art dir)', production: 'Lastik', category: 'Animation', featured: null, video: null, thumb: null },
  { title: 'Taxi Undercover — opening titles', director: '', dop: '', production: 'Lastik', category: 'Animation', featured: null, video: null, thumb: null },
  { title: 'VK Apps', director: '', dop: '', production: 'Lastik', category: 'Animation', featured: null, video: null, thumb: null },
  { title: 'Big Cup', director: '', dop: '', production: 'Lastik', category: 'Animation', featured: null, video: null, thumb: null },
  { title: 'Uralsib HR Campaign', director: '', dop: '', production: 'Kollektiv / Lastik', category: 'Animation', featured: null, video: null, thumb: null },

  { title: 'Sheena 667', director: 'Grigory Dobrygin', dop: 'Mikhail Krichman', production: '1h 37m', category: 'Film', featured: null, video: null, thumb: null },
  { title: 'What Do We Do?', director: 'Mikhail Segal', dop: 'Maxim Trapo', production: '6:34', category: 'Film', featured: null, video: { type: 'drive', id: '1xpbL6lSrBBG0jN9SIe4X2vOenJ03ux16' }, thumb: null }
];
