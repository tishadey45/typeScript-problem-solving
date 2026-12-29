
function getBatteryStatus(percentage: number): string {
  if (percentage < 0 || percentage > 100 || Number.isNaN(percentage)) {
    throw new RangeError("Percentage must be between 0 and 100.");
  }

  if (percentage <= 20) return "Low";
  if (percentage <= 50) return "Medium";
  if (percentage <= 90) return "High";
  return "Full";
}

console.log(getBatteryStatus(10));
console.log(getBatteryStatus(35));
console.log(getBatteryStatus(75));
console.log(getBatteryStatus(100));