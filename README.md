🏗️ Infrastructure Architecture
1. Networking & Secure Access (AWS)

VPC Design: Custom-engineered VPC featuring Public and Private subnet isolation across multiple Availability Zones to ensure high availability.

Connectivity: * AWS Client VPN: Established secure, encrypted tunnels for administrative access to the private cluster environment.

Certificate Management (ACM): Implemented a private PKI (Public Key Infrastructure). Generated a Root CA within AWS ACM to sign and issue internal certificates, ensuring encrypted communication between services.

Secrets Management: Integrated AWS Secrets Manager to securely store the Django SECRET_KEY, Database credentials, and API tokens.

2. The Kubernetes Cluster (Kube-adm)

Orchestration: Multi-node cluster bootstrapped using Kube-adm on EC2 instances.

Networking (CNI): Calico CNI plugin was utilized for high-performance Pod networking and the implementation of granular Network Policies.

Service Exposure: * LoadBalancer Service Type: Transitioned from ClusterIP to Service Type: LoadBalancer, allowing AWS to automatically provision Elastic Load Balancers (ELB) for direct, internet-scale availability.

Ingress Management: Utilized Nginx Ingress to handle complex path-based routing (API vs. Frontend) behind the AWS Load Balancer.

🛠️ The DevSecOps Toolchain
Tool	Purpose
GitLab	Version Control System (VCS) and source of truth.
Jenkins	Automation server orchestrating the end-to-end pipeline.
Harbor	Private Enterprise Registry for secure, scanned image storage.
SonarQube	SAST (Static Application Security Testing) for code quality and vulnerability analysis.
Trivy	Vulnerability scanning for the local filesystem and container images.
Docker	Multi-stage builds for optimized, production-ready images.
🔄 Automated CI/CD Pipeline
The pipeline is triggered by a GitLab push and executes the following professional-grade stages:

Environment Preparation: Initializing the workspace and pulling source code from GitLab.

Code Analysis: SonarQube performs deep-scan analysis for code smells, bugs, and security vulnerabilities.

Security Auditing: Trivy scans the repository and final container images. Currently configured for audit-mode visibility; it logs all High/Critical vulnerabilities for remediation without blocking the build, ensuring rapid development velocity.

Containerization: * Backend: Uses a specialized Dockerfile that handles collectstatic by bypassing AWS lookups during the build phase.

Frontend: Optimized Nginx-based image serving the React production build.

Harbor Registry: Images are tagged and pushed to the private Harbor instance for distribution.

K8s Deployment: Automated rollout via kubectl to the cluster,through Rolling Updates.