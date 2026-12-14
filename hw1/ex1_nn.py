import torch
import matplotlib.pyplot as plt

# torch settings
torch.set_default_dtype(torch.float64)
torch.set_num_threads(16) # --> adapt to your own machine, it should be smaller than your number logical CPU cores
# matplotlib settings
plt.rcParams["text.usetex"] = False
plt.rcParams["lines.markersize"] = 3
plt.rcParams["font.size"] = 18

################################

Lx = 1
Ly = 1
Nx = 80 * Lx + 1
Ny = 80 * Ly + 1
shape1 = (Nx, Ny)
Nx = torch.tensor(Nx)
Ny = torch.tensor(Ny)
dx = (Lx / (Nx - 1))
dy = (Ly / (Ny - 1))
X = torch.meshgrid(torch.linspace(0, Lx, Nx), torch.linspace(0, Ly, Ny), indexing='ij')
X = torch.cat((X[0].reshape(-1, 1), X[1].reshape(-1, 1)), dim=1)

u = torch.stack((2*X[:, 0] + X[:, 1], torch.pow(0.8*X[:, 0], 2)), dim=1)
# u_alternative = torch.stack((X[:, 0] + 0.5 * torch.sin(torch.pi * X[:, 1]), X[:, 1]), dim=1)

def plot_deformation_fixed(X, u):
    X_def = X + u
    
    distances = torch.norm(u, dim=1)
    
    fig, axs = plt.subplots(2, 1, figsize=(8, 6))
    
    axs[0].scatter(X[:, 0], X[:, 1], c='black', marker='o', s=1)
    
    axs[1].scatter(X_def[:, 0], X_def[:, 1], c=distances, cmap='viridis', marker='o', s=1)
    
    plt.tight_layout()
    
    plt.savefig("deformation_plot.png", dpi=300, bbox_inches='tight')

plot_deformation_fixed(X, u)
