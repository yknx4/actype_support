import "./src/index";

const date = new Date("2024-05-15");
console.log("Date:", date.toISOString().split('T')[0]);
console.log("Quarter:", date.quarter());
console.log("Is Friday?", date.is_friday());
console.log("Days in quarter:", date.days_in_quarter());
console.log("Next month:", date.next_month().toISOString().split('T')[0]);
console.log("Days until 2024-05-22:", date.days_until(new Date("2024-05-22")));
console.log("Is this year?", date.is_this_year());

const start = new Date("2024-05-10");
const end = new Date("2024-05-20");
console.log("Between 2024-05-10 and 2024-05-20?", date.between(start, end));
