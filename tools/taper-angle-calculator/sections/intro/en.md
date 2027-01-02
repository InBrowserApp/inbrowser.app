## Which taper angle do I need?

The **half-angle** is the angle between the tapered surface and the centerline in an axial section. Use it to draw one side of a turned shaft in CAD. If you're setting a lathe compound, check where its scale reads zero. A scale referenced to the cross slide uses the complement of the angle from the spindle axis.

The **included angle** spans both sides extended to their intersection. Use this full angle when a drawing specifies the cone's opening angle. A 60° included angle puts each side at 30° to the axis.

## Measure a shaft or bore

Measure the large diameter D and the small diameter d at two cross sections. Measure the distance L **along the axis** between those sections. Exclude straight shoulders and chamfers. The sloping surface length would give the wrong angle. Use millimeters throughout or inches throughout.

For example, a shaft goes from 30 mm to 20 mm over 100 mm. The diameter changes by 10 mm, so each side moves inward by 5 mm. The [right triangle](/tools/right-triangle-calculator/) on one side gives the half-angle `α = atan((D − d) / (2L))`. Here `atan(5 / 100) ≈ 2.8624°`. Doubling the unrounded angle gives **5.7248°** across both sides.

## Convert a taper ratio to degrees

A diameter taper of `1:10` means the diameter changes by one unit in ten units of axial length. Choose **Taper ratio** and enter 10. For any `1:N` diameter taper, the half-angle is `atan(1 / (2N))`. If a drawing gives the slope of just one side, double that slope to get the diameter change per unit.

In inch measurements the same taper changes diameter by 0.1 inch per inch, or **1.2 inches per foot**. Divide an inches-per-foot value by 12 to find the change per inch. Compare the definitions in [LittleMachineShop’s taper tables](https://www.littlemachineshop.com/reference/tapers.php). Rounded diameters and lengths on a chart may give a slightly different angle from the nominal specification.
