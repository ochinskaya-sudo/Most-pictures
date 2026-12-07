// Все ролики сайта. Чтобы добавить ролик — скопируй строку и поменяй поля.
// category: 'Commercials' | 'Documentary' | 'Animation' | 'Film'
// featured: номер в блоке Featured (1–6) или null
// video: { type: 'drive' | 'kinescope' | 'youtube' | 'vimeo', id: '...' } или null
// thumb: путь к обложке, например 'assets/thumbs/yandex-ultima.jpg', или null
window.WORKS = [
  { title: 'Yandex Ultima', director: 'Lorenzo Gironi', dop: 'Alessandro Ubaldi', production: 'Stink', category: 'Commercials', featured: 1, video: null, thumb: null },
  { title: 'MTS', director: 'Vladimir Beck', dop: 'Ksenia Sereda', production: 'Stink', category: 'Commercials', featured: 2, video: { type: 'drive', id: '1YEBcnDGHy6hKFPqOkTbPS8g_NVzyLcz4' }, thumb: null },
  { title: 'Adrenaline Rush', director: 'Rob Chiu', dop: 'Matias Boucard', production: 'Stink', category: 'Commercials', featured: 5, video: { type: 'drive', id: '1RpiCvBTDoWavxBfkkSgf0A2TqGCILhx3' }, thumb: null },
  { title: 'Bakcell', director: 'Marco Bellone & Giovanni Consonni', dop: 'Luca Costantini', production: 'Martini Shot', category: 'Commercials', featured: 3, video: { type: 'drive', id: '10Abv-EZZRS6B_5CpREIXol274FvPs4Hz' }, thumb: null },
  { title: 'Sberbank Feb 23', director: 'Alexander Soloviev', dop: 'Igor Grinyakin', production: 'Stink', category: 'Documentary', featured: null, video: null, thumb: null },
  { title: 'Sber Zvuk', director: 'Alexey Platonov', dop: 'Nadya Stepanova (art dir)', production: 'Lastik', category: 'Animation', featured: 6, video: { type: 'drive', id: '1fz_ZfC4qJfVz_R1oc3jY9W73-k-wMWdS' }, thumb: null },

  { title: 'Sber — Education Loan', director: 'Roman Duneshenko', dop: 'Vladimir Shiyan', production: 'Takeshot', category: 'Commercials', featured: null, video: { type: 'drive', id: '1SNok7YfFRq3SNcu7inrQJlsK3Hyqi3tc' }, thumb: null },
  { title: 'Pyaterochka — Rokubsy', director: 'Igor Isakov', dop: 'Vladimir Volmer', production: 'Takeshot', category: 'Commercials', featured: null, video: { type: 'drive', id: '1-uvPGRXowIMFQwfx5ACuuGlIxVRBi-Br' }, thumb: null },
  { title: 'Intel', director: 'Alexey Krupnik', dop: 'Denis Firstov', production: 'Stereotactic', category: 'Commercials', featured: 4, video: { type: 'drive', id: '1Ka61bYLPrOk3fgokNW2mSmqalkeT3EP1' }, thumb: null },
  { title: 'Sberbank', director: 'Kirill Novikov', dop: 'Andrey Mayka', production: 'Stink', category: 'Commercials', featured: null, video: { type: 'drive', id: '15k_uspxU9lbDk_W0uSsthBrZDvtUp2dL' }, thumb: null },
  { title: 'Sberbank E-Apteka', director: 'Lastik', dop: 'Volodya Shiyan', production: 'Zebra Hero', category: 'Commercials', featured: null, video: { type: 'drive', id: '1prVzbk1VTmyOv4KgOAqSZv2KYke61bQl' }, thumb: null },
  { title: 'M-Video', director: 'Ilya Cherepitsa', dop: 'David Khaiznikov', production: 'Stink', category: 'Commercials', featured: null, video: { type: 'drive', id: '1HPd1G3PHupMFlR86-vw-bk09Jb4Mp2vg' }, thumb: null },
  { title: 'MTS Smart University', director: 'Vladimir Beck', dop: 'Dasha Grafova', production: 'Stink', category: 'Commercials', featured: null, video: { type: 'drive', id: '11NSXYhr3qI8XztJGYS5VChjO_PN-dyst' }, thumb: null },
  { title: 'MTS Security', director: 'Ilya Soloviev', dop: 'Ivan Solomatin', production: 'Stink', category: 'Commercials', featured: null, video: { type: 'drive', id: '1wa7fJJMmeIbsvjLjId1SK6uXVk_-6-Fw' }, thumb: null },
  { title: 'GazPromBank', director: 'Tigran Bezhanov', dop: 'Marat Adelshin', production: 'Fresh Production', category: 'Commercials', featured: null, video: { type: 'drive', id: '1bXcc-InDXFnEUCeDT0rvBv_wVLkqXqzg' }, thumb: null },
  { title: 'Tinkoff Mobile', director: 'Lena Tsodykovskaya', dop: 'Igor Grinyakin', production: 'Zebra Hero', category: 'Commercials', featured: null, video: { type: 'drive', id: '17oDi_mCDUt5P9JrDLSym-7qY51-bWH4G' }, thumb: null },
  { title: 'Visa + UniCredit Bank', director: 'Vitaly Shepelev', dop: 'Mikhail Khasaya', production: 'Stink', category: 'Commercials', featured: null, video: { type: 'drive', id: '141kWzigyhlw8HgD3NvU3pM79BUcPlRAc' }, thumb: null },
  { title: 'Complivit', director: 'Nick Sawyer', dop: 'Nick Sawyer', production: 'Metrafilms', category: 'Commercials', featured: null, video: { type: 'drive', id: '1vXMNENK2immKovTuWLSKcHWL7lAS6bYg' }, thumb: null },
  { title: 'ZEWA', director: 'Kirill Kulagin', dop: 'Artem Zamashnoy', production: 'Stink', category: 'Commercials', featured: null, video: null, thumb: null },
  { title: 'Alfa Bank', director: 'Artemy Ortus', dop: 'Konstantin Mazov', production: 'ASAP', category: 'Commercials', featured: null, video: { type: 'drive', id: '10LJ_EKaQCP_JeeLJmtzXJ3DAcGM1Xz1s' }, thumb: null },
  { title: 'Samsung Galaxy A', director: 'Alexander Soloviev', dop: 'Yasia Skrynnikova', production: 'Focus Films', category: 'Commercials', featured: null, video: { type: 'drive', id: '1YL6spZJ3MEZmaVDygigtuJCBFkS41R-v' }, thumb: null },
  { title: 'Egor Creed — You Are My Galaxy', director: 'Sergey Shubin', dop: 'Vladimir Ushakov', production: 'Focus Films', category: 'Commercials', featured: null, video: { type: 'drive', id: '1wCi3sKBopU9TV7tsPJ8UDVkj-aghjQeI' }, thumb: null },
  { title: 'Ravon', director: 'Nigel Simpkiss', dop: 'Andrew Boulter', production: 'Focus Films', category: 'Commercials', featured: null, video: { type: 'drive', id: '1AltrxLT8AeCGBps97n953tYHTd_mBaAH' }, thumb: null },
  { title: 'Beeline', director: 'Alexander Soloviev', dop: 'Mikhail Khasaya', production: 'Metrafilms', category: 'Commercials', featured: null, video: { type: 'drive', id: '1l0s1CesogFscifqVtFoo-riv0HfebQqi' }, thumb: null },
  { title: 'Kaspersky', director: 'Artur Miroshnichenko', dop: 'Konstantin Silakov', production: 'Bake House', category: 'Commercials', featured: null, video: null, thumb: null },

  { title: 'Beru Back to School', director: 'Kirill Kulagin', dop: 'Artem Sadovnikov', production: 'Stink', category: 'Documentary', featured: null, video: { type: 'drive', id: '1P0M--HEV2zXsTxHN0m6Rt3Lz-2QHcgJZ' }, thumb: null },

  { title: 'Volkovskaya Brewery', director: 'Alexey Platonov', dop: 'Nikolay Shikhachevsky (lead animator)', production: 'Lastik', category: 'Animation', featured: null, video: { type: 'drive', id: '1zs9ODXyfgQN29ZITmCsdKCflOm6FfP7x' }, thumb: null },
  { title: 'R.O.C.S.', director: 'Alexey Platonov', dop: 'Nadya Stepanova (art dir)', production: 'Lastik', category: 'Animation', featured: null, video: { type: 'drive', id: '1oXyBdFYVJqe-lM2G8kau5Vk3qOt6NExY' }, thumb: null },
  { title: 'Taxi Undercover — opening titles', director: '', dop: '', production: 'Lastik', category: 'Animation', featured: null, video: { type: 'drive', id: '1rJaIkDKxcZ_IBpiuZ4-TRTV3QEYZoXe3' }, thumb: null },
  { title: 'VK Apps', director: '', dop: '', production: 'Lastik', category: 'Animation', featured: null, video: { type: 'drive', id: '1T978p_1NVGaexi9DvChdeEB45Ur2y3Ul' }, thumb: null },
  { title: 'Big Cup', director: '', dop: '', production: 'Lastik', category: 'Animation', featured: null, video: { type: 'drive', id: '1YTUrgjHn7uYNIjj1Z3MW2lJaXsyvyt5d' }, thumb: null },
  { title: 'Uralsib HR Campaign', director: '', dop: '', production: 'Kollektiv / Lastik', category: 'Animation', featured: null, video: { type: 'drive', id: '1IsykLn7Z0cVZksi4L061EDv__JeXxAf5' }, thumb: null },

  { title: 'Sheena 667', director: 'Grigory Dobrygin', dop: 'Mikhail Krichman', production: '1h 37m', category: 'Film', featured: null, video: { type: 'drive', id: '1yy1Stqyvj2T_YcxSRFGvgxvOtQgtvtZV' }, thumb: null },
  { title: 'What Do We Do?', director: 'Mikhail Segal', dop: 'Maxim Trapo', production: '6:34', category: 'Film', featured: null, video: { type: 'drive', id: '1xpbL6lSrBBG0jN9SIe4X2vOenJ03ux16' }, thumb: null }
];
