module.exports = (req, res) => {
  if (req.method === "POST") {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "'data' must be an array"
      });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let lettersCollected = [];

    data.forEach(item => {
      let strItem = String(item);

      if (/^\d+$/.test(strItem)) {
        let num = parseInt(strItem, 10);
        sum += num;
        (num % 2 === 0 ? even_numbers : odd_numbers).push(strItem);
      } else if (/^[A-Za-z]+$/.test(strItem)) {
        alphabets.push(strItem.toUpperCase());
        lettersCollected.push(...strItem.split(""));
      } else {
        special_characters.push(strItem);
        lettersCollected.push(...strItem.match(/[A-Za-z]/g) || []);
      }
    });

    let concat_string = lettersCollected
      .map(ch => ch.toUpperCase())
      .reverse()
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    res.json({
      is_success: true,
      user_id: "nimisha_29082003",
      email: "your_email@example.com",
      roll_number: "YOURROLL123",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } else {
    res.status(405).json({ error: "Only POST allowed" });
  }
};