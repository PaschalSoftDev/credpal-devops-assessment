# CredPal DevOps Assessment

This repository contains the solution for the CredPal DevOps Engineer assessment. It includes a simple Node.js application, Docker configuration, CI/CD pipeline via GitHub Actions, and Infrastructure as Code using Terraform.

## Application Overview

A simple Node.js web application built with Express.

- `GET /health` - Returns health status.
- `GET /status` - Returns running status.
- `POST /process` - Simulates data processing.

## Part 1: Containerization

- **Dockerfile**: Implements a multi-stage build to keep the final image lightweight. It runs the application as a non-root user (`node`) for enhanced security and includes a `HEALTHCHECK` instruction.
- **docker-compose.yml**: Orchestrates the Node.js application and a Redis database. It configures the necessary environment variables and networks.

### How to run locally

1. Ensure Docker and Docker Compose are installed.
2. Run the following command in the root directory:
   ```bash
   docker-compose up --build
   ```
3. Access the application at `http://localhost:3000`. Test the endpoints:
   - `curl http://localhost:3000/health`
   - `curl http://localhost:3000/status`

## Part 2: CI/CD (GitHub Actions)

The pipeline is defined in `.github/workflows/ci-cd.yml`.

- **Triggers**: Pushes and Pull Requests to the `main` branch.
- **Jobs**:
  1. **Test**: Installs dependencies and runs Jest tests.
  2. **Build and Push**: Builds the Docker image and pushes it to GitHub Container Registry (GHCR). This only runs on pushes to `main`.
  3. **Deploy**: A placeholder job for deploying to AWS ECS. It uses GitHub Environments to enforce **manual approval** before production deployment.

## Part 3: Infrastructure as Code (Terraform)

The infrastructure is provisioned using Terraform (located in the `terraform/` directory) targeting AWS.

- **VPC**: Creates a VPC with public and private subnets across 2 Availability Zones, including NAT Gateways for private subnet internet access.
- **Compute**: Uses AWS ECS with Fargate for serverless container execution.
- **Load Balancer**: An Application Load Balancer (ALB) distributes traffic to the ECS tasks.
- **Security Groups**: Configured to allow HTTP/HTTPS to the ALB, and only traffic from the ALB to the ECS tasks.
- **SSL**: Configured an HTTPS listener on the ALB using an ACM certificate (commented out by default to allow initial apply without a cert).

### How to deploy infrastructure

1. Navigate to the `terraform` directory: `cd terraform`
2. Initialize Terraform: `terraform init`
3. Review the plan: `terraform plan`
4. Apply the configuration: `terraform apply`

## Part 4: Deployment Strategy

- **Zero-downtime deployment**: The ECS Service is configured with `deployment_minimum_healthy_percent = 50` and `deployment_maximum_percent = 200`. This ensures rolling updates where new tasks are spun up and registered with the ALB before old tasks are drained.
- **Manual Approval**: Configured in the GitHub Actions workflow using GitHub Environments. The `production` environment can be configured in the repository settings to require approval from specific reviewers before the `deploy` job runs.

## Part 5: Security & Observability Key Decisions

- **Secrets Management**: No secrets are hardcoded. AWS credentials and registry tokens are managed via GitHub Secrets. In Terraform, sensitive environment variables for the container should be injected via AWS Secrets Manager or Systems Manager Parameter Store.
- **HTTPS**: The ALB is configured to redirect HTTP traffic to HTTPS and terminate SSL using an AWS ACM certificate.
- **Non-root User**: The Dockerfile explicitly switches to the `node` user before running the application to prevent privilege escalation attacks.
- **Observability**:
  - Basic request logging is implemented in the Node.js app.
  - ECS tasks are configured to send logs to AWS CloudWatch (`awslogs` driver).
  - Container Insights is enabled on the ECS cluster for metrics.
  - A `/health` endpoint is used by both Docker `HEALTHCHECK` and the ALB target group to ensure traffic is only routed to healthy containers.

