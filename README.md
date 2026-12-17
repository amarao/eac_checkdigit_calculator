# EAC check digit calculator

[Open the calculator](https://amarao.github.io/eac_checkdigit_calculator/)

Calculate the three check digits printed on an Electricity Authority of Cyprus
(EAC) bill using the account number and amount due. The calculation runs in
your browser. The page neither sends nor saves your bill details.

## How to use it

1. Enter all **11 digits** of the account number, including any leading zeros.
2. Enter the amount due **in euros**. For €155.41, type `155.41` or `155,41`.
   Omit the currency symbol and thousands separators.
3. Select **Calculate check digits** and compare all three digits with the bill.

| Account number | Amount due | Check digits |
| --- | ---: | --- |
| `01626733164` | €155.41 | `465` |
| `94311200003` | €347.39 | `045` |

This independent calculator uses a formula reconstructed from bills. It
cannot confirm that an account exists, verify a balance or process a payment.

## How the algorithm works

Keep the account number as text and convert the amount to integer cents
without leading zeros. For example, €155.41 becomes `15541`.

For each weighted sum, start at the **rightmost digit**. Multiply each digit
by the next weight, repeating the pattern as you move left. Add the products.

1. **First digit** — Apply weights `1, 3, 7` to the cents. The digit is the
   smallest number you can add to the sum to reach a multiple of 10.
   For `15541`, the sum is `1×1 + 4×3 + 5×7 + 5×1 + 1×3 = 56`, so the digit is **4**.
2. **Middle digit** — Join the cents, account number and first digit in that
   order. Apply weights `5, 1, 3, 7` to the combined string. Take the remainder
   after dividing by 9, using **9** when the remainder is zero.
   For `15541` + `01626733164` + `4`, the sum is 213, giving **6**.
3. **Last digit** — Count the digits in the cents. There are **5** in `15541`.

Read the digits together to get **`465`**. Keep any leading zero in the result.

Some refunds have no printed code. For older slips with a code, enable
**Allow negative amounts for older refunds** and enter the negative amount.
The sums use its absolute value. The final count includes the minus sign.

## Checks and sources

The [calculator tests](calculator.test.mjs) cover EAC's
[household](https://www.eac.com.cy/en/supply/for-the-house/household-account-explanation/)
and [commercial](https://www.eac.com.cy/en/supply/commercial-and-industrial/my-account/commercial-account-explanation/)
examples and [70 municipal bills](lakatamia.csv). Positive amounts outside
four to six digits in cents are extrapolations.

See the [full formula and worked examples](aglo.md) or
[run the calculator and tests locally](PAGES.md).
