# EAC Cyprus check-digit algorithm

The three-digit code is `CXL`. Calculate it from the full **11-digit account
number** `A` and the **amount due in integer cents** `B`. Keep the account
and result as strings to preserve leading zeros. Write the positive amount
without padding, currency symbols or separators. For example, €155.41 becomes
`15541`.

## Calculation

Define `W(digits, weights)` as the sum of digit × weight products. Start at
the **rightmost digit** with the first weight, move left and repeat the
weights as needed. Restart the pattern for each call.

```text
C = (10 - (W(B, [1, 3, 7]) mod 10)) mod 10
S = W(A, [1, 3, 7, 5]) + 5 × C + W(B, [5, 1, 3, 7])
X = 1 + ((S - 1) mod 9)
L = number of digits in B
code = concatenate(C, X, L)
```

The first digit `C` can be zero. The middle digit `X` is the digital root
of `S` and ranges from 1 to 9. **If `S` is divisible by 9, use 9.**

## Worked example

For account `01626733164` and €155.41, the digits of the amount from right
to left are `1, 4, 5, 5, 1`.

```text
W(B, [1, 3, 7])    = 1×1 + 4×3 + 5×7 + 5×1 + 1×3 = 56
C                  = (10 - 6) mod 10 = 4
W(A, [1, 3, 7, 5]) = 129
W(B, [5, 1, 3, 7]) = 1×5 + 4×1 + 5×3 + 5×7 + 1×5 = 64
S                  = 129 + 5×4 + 64 = 213
X                  = 1 + (212 mod 9) = 6
L                  = 5
```

The resulting code is **`465`**. Run `python3 eac.py 01626733164 15541`
to reproduce it.

## Test cases

| Account | Cents | Code | Case |
| --- | ---: | --- | --- |
| `94311200003` | 34739 | `045` | Leading zero in the code |
| `49216903606` | 7373 | `884` | Four-digit amount |
| `67064000002` | 280998 | `496` | Middle sum of 261, divisible by 9 |

## Scope and refunds

This reconstruction matches 95 known codes across 12 accounts. Positive
amounts in the test data have four to six digits in cents. Other lengths
are extrapolations. The [calculator](eac.py) requires the length to fit in
one digit and rejects zero amounts.

Some refunds have no printed code. For the two historical refunds with
codes, use the absolute amount for both weighted sums and count the minus
sign in `L`. For example, `python3 eac.py --legacy-refund 67064000002 -307067`
returns `787`. The calculator rejects negative amounts by default.

See the [verification results and sources](README.md#checks-and-sources)
or run `python3 -m unittest -v` to check the examples.
