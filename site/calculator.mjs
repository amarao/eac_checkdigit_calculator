function weighted(digits, weights) {
  return [...digits].reverse().reduce((sum, d, i) => sum + Number(d) * weights[i % weights.length], 0);
}

export function calculate(account, euros, legacy = false) {
  if (!/^\d{11}$/.test(account)) throw Error('Enter all 11 account digits, including any leading zeros.');
  const parts = /^(-?)(\d+)(?:[.,](\d{1,2}))?$/.exec(euros);
  if (!parts) throw Error('Enter euros with up to two decimal places and no thousands separators.');
  const [, sign, whole, fraction = ''] = parts;
  if (sign && !legacy) throw Error('For older refunds with a printed code, enable legacy refunds.');
  const cents = (whole + fraction.padEnd(2, '0')).replace(/^0+/, '');
  if (!cents) throw Error('Enter a nonzero amount.');
  const length = cents.length + sign.length;
  if (length > 9) throw Error('The signed amount in cents must fit in nine characters.');
  const first = (10 - weighted(cents, [1, 3, 7]) % 10) % 10;
  const total = weighted(cents + account + first, [5, 1, 3, 7]);
  return {code: `${first}${total % 9 || 9}${length}`, extrapolated: cents.length < 4 || cents.length > 6};
}
