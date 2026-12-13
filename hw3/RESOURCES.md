# Deep Energy Method Resources

## Knowledge

- [Paper: Samaniego et al., "An energy approach to the solution of PDEs in computational mechanics via machine learning" (CMAME 2020), arXiv:1908.10407](https://arxiv.org/abs/1908.10407)
  The founding DEM paper: energy as loss, Dirichlet BCs by output transform, many elasticity examples. Use for: the core idea, citations in the report.
- [Paper: Nguyen-Thanh, Zhuang, Rabczuk, "A deep energy method for finite deformation hyperelasticity" (EJM-A/Solids 2020)](https://doi.org/10.1016/j.euromechsol.2019.103874) and [code](https://github.com/MinhNguyenIKM/dem_hyperelasticity)
  Listed on the task sheet; reference implementation of a DEM training loop. Use for: comparing code structure.
- [Paper: Hildebrand & Klinge, "Comparison of Neural FEM and Neural Operator Methods for applications in Solid Mechanics", arXiv:2307.02494](https://arxiv.org/abs/2307.02494) (journal version: [Neural Comput. & Appl. 2024](https://doi.org/10.1007/s00521-024-10132-2))
  Written by the course team: their view of "neural FEM" (DEM-like) for elastostatics with FEM as benchmark. Use for: validation methodology and what the graders expect.
- [Paper: Sukumar & Srivastava, "Exact imposition of boundary conditions with distance functions in physics-informed deep neural networks", arXiv:2104.08426](https://arxiv.org/abs/2104.08426)
  General theory behind "multiply the output by a function that vanishes on the boundary". Use for: justifying the Dirichlet transform.
- [Book: *Deep Learning in Computational Mechanics: An Introductory Course*, 2nd ed., Springer 2025](https://doi.org/10.1007/978-3-031-89529-6)
  Course textbook (task sheet). Use for: textbook-level explanations of autograd, PINNs, DEM.
- [Review: Herrmann & Kollmannsberger, "Deep learning in computational mechanics: a review", Comput. Mech. 2024](https://doi.org/10.1007/s00466-023-02434-4)
  Use for: placing DEM among other methods in the report's introduction.

- [Paper: Liang, Gao & Li, "SEM: a shallow energy method for finite deformation hyperelasticity problems", Acta Mech. 233 (2022)](https://doi.org/10.1007/s00707-022-03174-x)
  The RBF version of DEM that Hildebrand & Klinge (§3.2) cite as "Shallow Energy Method". Uses numerical integration + L-BFGS. Use for: citing the RBFNN variant.
- [Paper: Fornberg, Larsson & Flyer, "Stable computations with Gaussian radial basis functions" (SIAM J. Sci. Comput.)](https://www.colorado.edu/amath/sites/default/files/attached-files/siscmanuscript.pdf)
  Why wide Gaussians are accurate but ill-conditioned. Use for: the h/α trade-off in task 7.
- [Book: Fasshauer, *Meshfree Approximation Methods with MATLAB* (World Scientific 2007)](https://de.mathworks.com/academia/books/meshfree-approximation-methods-with-matlab-fasshauer.html)
  Standard RBF text; §1.5 on stability/trade-off principles. Use for: textbook citation on shape parameters.
- [Report: Broomhead & Lowe, "Multivariable functional interpolation and adaptive networks" (RSRE memo 4148; Complex Systems 2, 1988)](https://apps.dtic.mil/sti/pdfs/ADA196234.pdf)
  The origin of RBF networks. Use for: the definition/citation of an RBFNN.

## Wisdom (Communities)

- Course supervisor / ISIS forum of the course: the highest-value place to check assumptions (plane stress vs plane strain, what counts as "analytical solution").
- [PyTorch Forums](https://discuss.pytorch.org/): for autograd and training-loop problems.

## Gaps
- Hildebrand & Klinge give no formulas for SEM; the closed-form integrals in Lesson 3 are my own derivation, verified numerically (not from a source). The group should confirm the intended interpretation of "analytic integrals" with the supervisor.
- A short, trusted source on analytical solutions for a cantilever under end shear (Timoshenko & Goodier, *Theory of Elasticity*), needed for task 7/8.
- An FEM tool choice for task 7 (e.g. FEniCSx or scikit-fem): not yet researched.
