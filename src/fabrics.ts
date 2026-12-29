export const fabrics = [
  ['Yari', 'Oxford'], ['Miles', 'Knitted'], ['Rees', 'Brushed'], ['Ruiz', 'Brushed'],
  ['Haris', 'Poplin'], ['Coari', 'Poplin'], ['Brandy', 'Pinpoint'], ['Declan', 'Poplin'],
  ['Stonearby', 'Double stripe'], ['Mueller', 'Knitted'], ['Cupstock', 'Oxford'], ['Bertram', 'Cotton'],
  ['Whirlwind', 'Linen blend'], ['Arlice', 'Floral'], ['East Finchley', 'Peach skin'], ['Helton', 'Linen–cotton'],
].map(([name, kind]) => ({ name, kind, image: `/fabrics/${name.toLowerCase().replace(' ', '-')}.svg` }))
