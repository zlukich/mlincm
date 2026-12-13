# Mission: The Deep Energy Method (DEM) for linear elastostatics: HA3

## Why
Hand in Task Sheet 3 of *Machine Learning in Computational Mechanics* (TU Berlin) with code our group understands well enough to write ourselves, validate and defend in the report: every hyperparameter, every boundary-condition trick, every accuracy claim.

## Success looks like
- A trained NN and a trained RBFNN that minimise the potential energy for both load cases (tension right, shear top) and both clamps (left, bottom)
- Being able to explain *why* the energy can be used as a loss and how Dirichlet BCs are enforced exactly
- Analytical and FEM reference solutions, with the error discussed critically
- A systematic hyperparameter search whose method and results we can justify

## Constraints
- Less than one week until the deadline: lessons must be short and feed straight into the notebook `DEM.ipynb`
- Weak spots: mechanics theory, PyTorch/autograd, RBF networks, validation/FEM (all four)
- Allowed: Python, PyTorch, NumPy, Matplotlib; no library may implement major parts of the algorithm
- Tasks 2–4 (kinematics, Hooke, potential energy) are already done in `DEM.ipynb` as of 2026-12-13

## Out of scope (for now)
- Task 9 (exploration elective): only after tasks 1–8 are done
- Neural operators, PINN collocation methods beyond a mention
