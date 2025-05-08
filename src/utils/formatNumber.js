const formatNumber = (num) =>
  new Intl.NumberFormat("en", {
    notation: "compact",
    compactDisplay: "short",
  }).format(num);

export default formatNumber;
