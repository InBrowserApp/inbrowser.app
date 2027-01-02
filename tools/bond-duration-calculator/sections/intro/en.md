## How does a change in yield affect a bond’s price?

Enter the annual coupon rate and the nominal annual yield to maturity (YTM) as percentages. Use the same compounding frequency as the coupon payments. If you know the market price instead, use the [bond yield calculator](/tools/bond-yield-calculator/) to find YTM first.

A basis point is 0.01 percentage points. A change of **100 basis points** takes a 5% yield to 6%. For a drop from 5% to 4%, enter **−100**. Change the yield while keeping the coupon fixed to see why the price moves in the opposite direction.

## Modified duration vs. Macaulay duration

Macaulay duration is the average time in years until you receive the bond’s cash flows, weighted by each payment’s share of the price. A zero-coupon bond pays only at maturity, so its Macaulay duration equals its remaining term.

Modified duration measures price sensitivity. Divide Macaulay duration by one plus the yield per period. For a small yield change expressed as a decimal, the approximate return from the price move is `−Dmod × Δy`. As [FINRA explains](https://www.finra.org/investors/insights/bonds-interest-rate-changes-duration), a higher duration generally means a larger price move for the same yield change.

## Example with a five-year bond

A 5% annual coupon paid every six months gives 2.50 per 100 of face value each period. At 5% YTM the bond is worth 100. Its Macaulay duration is about **4.4854 years**. Dividing by `1 + 0.05 / 2` gives a modified duration of **4.3760 years**.

A one-point rise in yield implies a price drop of about **4.3760%** using duration. Discounting all ten payments at 3% per half-year, including the principal at maturity, gives a new price of **95.7349**, a drop of **4.2651%**. The difference arises because the price–yield curve is not a straight line.

## When does this model apply?

Use complete periods for a fixed-rate bond with no embedded options. The calculation starts on a coupon date just after payment, assumes full repayment at par and excludes accrued interest, taxes, fees and default. Both prices are for the same date. The comparison measures an immediate price change, not the total return over a holding period.
