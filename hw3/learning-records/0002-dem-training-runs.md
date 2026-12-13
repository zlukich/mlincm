# Working DEM: transform-based clamp and training loop for both load cases

After replacing the node-masking clamp (misconception: zeroing grid outputs enforces a Dirichlet BC; with pointwise autograd it doesn't) with u = g(X)·N(X), the user trained tension+clamped-left and shear+clamped-bottom and plotted u_x, u_y, the deformed shape and the loss history. They asked about the flat (nx*ny, 2) vs grid (nx, ny, 2) layout and about why g is divided by L, so they now reason about shapes and scaling. Next gaps: convergence criteria, the load calibration for shear (the block bends, so ε_max ≫ 0.1), and analytical references.

**Evidence**: plots from 2026-12-13 (Π = −0.803 tension, −1.809 shear after 500 epochs).
