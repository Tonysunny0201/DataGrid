export default function makeData(count = 20000) {
  const firstNames = ["Aarav","Vihaan","Kabir","Aditya","Isha","Anaya","Diya","Aanya","Vivaan","Arjun","Riya","Sara"];
  const lastNames = ["Sharma","Patel","Reddy","Gupta","Kumar","Singh","Nair","Das","Mehta","Chopra","Bose","Iyer"];
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const randomFrom = (arr) => arr[rand(0, arr.length - 1)];

  const rows = [];
  for (let i = 1; i <= count; i++) {
    const first = randomFrom(firstNames);
    const last = randomFrom(lastNames);
    rows.push({
      id: i,
      name: `${first} ${last}`,
      age: rand(18, 70)
    });
  }
  return rows;
}
