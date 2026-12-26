import trTR from './tr-TR'

test('tr-TR translates the calendar texts', () => {
  expect(trTR.Calendar).toMatchObject({
    title: 'Tarih seçimi',
    confirm: 'Onayla',
    start: 'Başlangıç',
    end: 'Bitiş',
    startAndEnd: 'Başlangıç/Bitiş',
    today: 'Bugün',
  })
})
