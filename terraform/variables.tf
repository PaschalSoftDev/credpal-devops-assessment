variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name of the project"
  type        = string
  default     = "credpal-app"
}

variable "app_port" {
  description = "Port exposed by the docker image"
  type        = number
  default     = 3000
}

variable "domain_name" {
  description = "Domain name for the application (e.g., api.example.com)"
  type        = string
  default     = "api.yourdomain.com"
}
