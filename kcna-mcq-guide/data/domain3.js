window.KCNA_QUESTIONS.push(
  {
    id: "KCNA-261",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Easy",
    question: "What is Helm in the Kubernetes ecosystem?",
    options: [
      "A container runtime",
      "The CNCF-graduated package manager for Kubernetes that packages manifests into reusable Charts",
      "A CNI networking plugin",
      "A log aggregation tool"
    ],
    answer: 1,
    explanation: "Helm manages Kubernetes applications through Charts—versioned packages of pre-configured Kubernetes resources.",
    reference: "CNCF Projects - Helm"
  },
  {
    id: "KCNA-262",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Easy",
    question: "In Helm, what is the difference between a Chart and a Release?",
    options: [
      "A Chart is the package template/definition; a Release is a specific running instance of a Chart deployed into a cluster",
      "A Release is the YAML template; a Chart is the running Pod",
      "Charts are only for CRDs; Releases are only for Services",
      "They are synonyms"
    ],
    answer: 0,
    explanation: "You can install the same Chart multiple times into a cluster, creating distinct Releases (e.g., my-redis-dev, my-redis-prod).",
    reference: "Helm Concepts"
  },
  {
    id: "KCNA-263",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Medium",
    question: "Which file in a Helm Chart contains the default configuration values used to populate Go templates?",
    options: ["Chart.yaml", "values.yaml", "config.toml", "kustomization.yaml"],
    answer: 1,
    explanation: "values.yaml holds default values that can be overridden at install/upgrade time via `-f custom-values.yaml` or `--set`.",
    reference: "Helm Chart Structure"
  },
  {
    id: "KCNA-264",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Medium",
    question: "Which Helm command renders templates locally and prints the generated Kubernetes YAML without installing anything to the cluster?",
    options: ["helm dry-run", "helm template", "helm render", "helm preview"],
    answer: 1,
    explanation: "helm template <release> <chart> renders all templates locally so you can inspect or pipe them into kubectl/Git.",
    reference: "Helm CLI"
  },
  {
    id: "KCNA-265",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Medium",
    question: "Which Helm command reverts a Release to a previous revision?",
    options: [
      "helm undo <release>",
      "helm rollback <release> [revision]",
      "helm revert <release>",
      "helm restore <release>"
    ],
    answer: 1,
    explanation: "helm rollback <release> <revision> rolls a release back to an earlier stored revision.",
    reference: "Helm CLI"
  },
  {
    id: "KCNA-266",
    domain: "Cloud Native Application Delivery",
    topic: "Kustomize",
    difficulty: "Easy",
    question: "How does Kustomize differ from Helm in customizing Kubernetes manifests?",
    options: [
      "Kustomize uses Go template syntax (`{{ .Values }}`) exclusively",
      "Kustomize uses template-free YAML overlays and patches on top of a base configuration (`kustomization.yaml`)",
      "Kustomize requires a separate server component (Tiller)",
      "Kustomize only works with Docker Compose files"
    ],
    answer: 1,
    explanation: "Kustomize (built into `kubectl apply -k`) leaves base YAML untouched and applies environment-specific patches via overlays.",
    reference: "Kubernetes - Kustomize"
  },
  {
    id: "KCNA-267",
    domain: "Cloud Native Application Delivery",
    topic: "Kustomize",
    difficulty: "Medium",
    question: "Which kubectl flag applies a Kustomize directory?",
    options: ["kubectl apply -f", "kubectl apply -k", "kubectl apply --helm", "kubectl apply -o kustomize"],
    answer: 1,
    explanation: "kubectl apply -k <dir> (or kubectl kustomize <dir>) invokes the built-in Kustomize engine.",
    reference: "kubectl Kustomize"
  },
  {
    id: "KCNA-268",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Easy",
    question: "In a GitOps workflow, what serves as the single source of truth for the desired state of infrastructure and applications?",
    options: [
      "A CI server's local build cache",
      "A Git repository containing declarative manifests",
      "Manual `kubectl edit` commands on production",
      "The container registry's :latest tag"
    ],
    answer: 1,
    explanation: "GitOps stores declarative desired state in Git, providing full auditability, version history, and PR-based approvals.",
    reference: "OpenGitOps Principles"
  },
  {
    id: "KCNA-269",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Medium",
    question: "What are the four core OpenGitOps principles?",
    options: [
      "Declarative, Versioned and Immutable, Pulled Automatically, Continuously Reconciled",
      "Imperative, Mutable, Pushed Manually, Scheduled Daily",
      "Containerized, Serverless, Encrypted, Monitored",
      "Scripted, Tagged, Audited, Scaled"
    ],
    answer: 0,
    explanation: "OpenGitOps defines: 1) Declarative desired state, 2) Versioned & immutable storage (Git), 3) Pulled automatically by software agents, 4) Continuously reconciled.",
    reference: "OpenGitOps.dev"
  },
  {
    id: "KCNA-270",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Easy",
    question: "Which two CNCF projects are the most widely adopted Kubernetes GitOps continuous delivery controllers?",
    options: [
      "Argo CD and Flux",
      "Prometheus and Grafana",
      "Fluentd and Jaeger",
      "containerd and runc"
    ],
    answer: 0,
    explanation: "Argo CD and Flux are both CNCF-graduated GitOps tools that continuously sync Git repositories with Kubernetes clusters.",
    reference: "CNCF Projects - GitOps"
  },
  {
    id: "KCNA-271",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Medium",
    question: "Why is a 'Pull-based' GitOps deployment model often preferred over a 'Push-based' CI pipeline for cluster security?",
    options: [
      "Pull agents run inside the cluster and pull from Git, so external CI systems do not need direct admin credentials to the production Kubernetes API",
      "Pull-based deployments never use TLS",
      "Push-based pipelines cannot run tests",
      "Pull-based models skip container registries"
    ],
    answer: 0,
    explanation: "With an in-cluster GitOps operator (Argo CD / Flux), cluster credentials stay inside the cluster rather than being stored in external CI runners.",
    reference: "GitOps Security"
  },
  {
    id: "KCNA-272",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Medium",
    question: "In Argo CD, what does 'Drift Detection' (OutOfSync status) mean?",
    options: [
      "The cluster's live state differs from the desired state declared in the Git repository",
      "Worker nodes are running out of disk space",
      "The container image has a CVE",
      "DNS latency is above 100ms"
    ],
    answer: 0,
    explanation: "Argo CD compares live cluster state against Git; if someone runs a manual `kubectl edit`, Argo CD flags it as OutOfSync and can auto-heal.",
    reference: "Argo CD Concepts"
  },
  {
    id: "KCNA-273",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Easy",
    question: "What is the primary difference between Continuous Delivery and Continuous Deployment?",
    options: [
      "Continuous Delivery requires a manual approval gate before production; Continuous Deployment automatically deploys every passing change to production",
      "Continuous Deployment skips automated testing",
      "Continuous Delivery only applies to databases",
      "They mean the exact same thing"
    ],
    answer: 0,
    explanation: "Continuous Delivery keeps code always deployable with an optional manual gate; Continuous Deployment automates the final production release too.",
    reference: "CI/CD Concepts"
  },
  {
    id: "KCNA-274",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Medium",
    question: "Which open-source project is a Kubernetes-native framework for creating CI/CD pipelines using CRDs like `Task` and `Pipeline`?",
    options: ["Tekton", "Harbor", "CoreDNS", "Envoy"],
    answer: 0,
    explanation: "Tekton (CD Foundation) runs each CI/CD step as a container inside a Kubernetes Pod using CRDs (Task, Pipeline, PipelineRun).",
    reference: "Cloud Native CI/CD - Tekton"
  },
  {
    id: "KCNA-275",
    domain: "Cloud Native Application Delivery",
    topic: "Deployment Strategies",
    difficulty: "Easy",
    question: "How does a Blue-Green deployment strategy work?",
    options: [
      "It gradually shifts 5% of traffic to the new version",
      "It runs two identical environments (Blue = current, Green = new), verifies Green, and switches the router/Service selector atomically from Blue to Green",
      "It deletes all old Pods before starting new ones",
      "It only updates Pods in one namespace"
    ],
    answer: 1,
    explanation: "Blue-Green maintains two full environments for instant cutover and instant rollback, at the cost of temporarily doubling compute capacity.",
    reference: "Deployment Strategies"
  },
  {
    id: "KCNA-276",
    domain: "Cloud Native Application Delivery",
    topic: "Deployment Strategies",
    difficulty: "Easy",
    question: "What is a Canary deployment?",
    options: [
      "Deploying a new version to a small subset of users/traffic first to validate metrics before rolling out to 100%",
      "Deploying exclusively on bare-metal servers",
      "Stopping all traffic for 10 minutes during upgrade",
      "Running two databases simultaneously"
    ],
    answer: 0,
    explanation: "Canary releases expose a small percentage of live traffic (e.g., 5% -> 25% -> 100%) to the new version to limit blast radius.",
    reference: "Deployment Strategies"
  },
  {
    id: "KCNA-277",
    domain: "Cloud Native Application Delivery",
    topic: "Deployment Strategies",
    difficulty: "Medium",
    question: "Which CNCF progressive delivery project integrates with Argo CD or Ingress/Service Mesh to automate Canary and Blue-Green rollouts with metric-based analysis?",
    options: ["Argo Rollouts (or Flagger)", "Velero", "Rook", "etcd"],
    answer: 0,
    explanation: "Argo Rollouts and Flux Flagger provide progressive delivery controllers with automated Canary analysis and rollback.",
    reference: "Progressive Delivery"
  },
  {
    id: "KCNA-278",
    domain: "Cloud Native Application Delivery",
    topic: "Deployment Strategies",
    difficulty: "Medium",
    question: "What distinguishes A/B testing from a standard Canary deployment?",
    options: [
      "A/B testing routes traffic based on specific request attributes (headers, cookies, user segments) to measure business/UX outcomes, whereas Canary routes a small random % to verify technical health",
      "A/B testing is only for backend databases",
      "Canary deployments cannot be rolled back",
      "A/B testing requires restarting the cluster"
    ],
    answer: 0,
    explanation: "Canary focuses on operational safety/stability via traffic percentage; A/B testing targets specific user cohorts via HTTP headers/cookies for product experiments.",
    reference: "Deployment Strategies"
  },
  {
    id: "KCNA-279",
    domain: "Cloud Native Application Delivery",
    topic: "Operators",
    difficulty: "Easy",
    question: "What is the Kubernetes Operator pattern?",
    options: [
      "A human SRE team managing clusters 24/7",
      "A custom controller paired with CustomResourceDefinitions (CRDs) that encodes domain-specific operational knowledge to manage complex stateful apps",
      "A CLI plugin for kubectl",
      "A type of LoadBalancer"
    ],
    answer: 1,
    explanation: "Operators extend Kubernetes using CRDs + custom controllers to automate Day-1/Day-2 tasks like backups, failover, and upgrades (e.g., PostgreSQL Operator).",
    reference: "Operator Pattern"
  },
  {
    id: "KCNA-280",
    domain: "Cloud Native Application Delivery",
    topic: "Operators",
    difficulty: "Medium",
    question: "Which framework/SDK is commonly used to build Kubernetes Operators in Go, Ansible, or Helm?",
    options: ["Operator SDK / Kubebuilder", "Docker Compose", "Terraform", "Fluentd"],
    answer: 0,
    explanation: "Operator SDK (part of the CNCF Operator Framework) and Kubebuilder are the standard toolkits for scaffolding Kubernetes Operators.",
    reference: "Operator Framework"
  },
  {
    id: "KCNA-281",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "What is the Kubernetes Downward API used for?",
    options: [
      "Downgrading the Kubernetes cluster version",
      "Exposing a Pod's own metadata and fields (like Pod name, namespace, IP, labels, or resource limits) to containers via env vars or volume files",
      "Reducing Pod replica counts",
      "Sending metrics to Prometheus"
    ],
    answer: 1,
    explanation: "The Downward API lets containers inspect their own Pod/Container metadata without needing to call the Kubernetes API server.",
    reference: "Downward API"
  },
  {
    id: "KCNA-282",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "Which Pod container lifecycle hooks does Kubernetes support?",
    options: [
      "onCreate and onDelete",
      "postStart and preStop",
      "beforePull and afterExit",
      "init and finalize"
    ],
    answer: 1,
    explanation: "postStart executes immediately after a container is created; preStop executes synchronously before SIGTERM is sent during Pod termination.",
    reference: "Container Lifecycle Hooks"
  },
  {
    id: "KCNA-283",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "Why is a `preStop` hook (e.g., `sleep 5`) often used in high-traffic web Pods?",
    options: [
      "To give kube-proxy and Ingress controllers time to remove the Pod from endpoints before the app stops accepting connections",
      "To speed up container image pulls",
      "To flush etcd",
      "To bypass readinessProbe"
    ],
    answer: 0,
    explanation: "Endpoint removal happens asynchronously in parallel with Pod termination; a brief preStop sleep prevents in-flight requests from hitting a closed socket.",
    reference: "Graceful Shutdown"
  },
  {
    id: "KCNA-284",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Easy",
    question: "Where should cloud-native applications write their logs according to the Twelve-Factor App methodology?",
    options: [
      "To local `/var/log/app.log` files rotated manually",
      "As unbuffered event streams to `stdout` and `stderr`",
      "Directly into etcd",
      "To a ConfigMap"
    ],
    answer: 1,
    explanation: "Writing logs to stdout/stderr lets the container runtime and cluster log collectors (Fluent Bit, Promtail) capture and ship them centrally.",
    reference: "Twelve-Factor App - Logs"
  },
  {
    id: "KCNA-285",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Medium",
    question: "What is 'Immutable Infrastructure' in cloud-native application delivery?",
    options: [
      "Never updating applications after launch",
      "Never patching or modifying running servers/containers in-place; instead, build a new image/artifact and replace the old instances",
      "Using read-only databases",
      "Locking Git branches"
    ],
    answer: 1,
    explanation: "Immutable infrastructure eliminates configuration drift by replacing entire container images/Pods rather than SSHing in to patch live systems.",
    reference: "Cloud Native Principles"
  },
  {
    id: "KCNA-286",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Medium",
    question: "In Helm, where are releases stored by default in modern Helm v3?",
    options: [
      "In the Tiller Pod's memory",
      "As Kubernetes `Secret` objects in the release's namespace",
      "In a local SQLite file on the developer's laptop",
      "In kube-public ConfigMaps"
    ],
    answer: 1,
    explanation: "Helm v3 removed Tiller and stores release metadata as Secrets (type helm.sh/release.v1) directly in the target namespace.",
    reference: "Helm v3 Architecture"
  },
  {
    id: "KCNA-287",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Medium",
    question: "What is a Helm Hook (e.g., `helm.sh/hook: pre-upgrade`)?",
    options: [
      "A Git pre-commit script",
      "An annotation that runs a Kubernetes Job/Pod at specific points in a release lifecycle (such as database migrations before an upgrade)",
      "A webhook in kube-apiserver",
      "A CNI plugin hook"
    ],
    answer: 1,
    explanation: "Helm hooks let chart authors trigger Jobs/resources at lifecycle events like pre-install, post-install, pre-upgrade, and post-delete.",
    reference: "Helm Hooks"
  },
  {
    id: "KCNA-288",
    domain: "Cloud Native Application Delivery",
    topic: "Kustomize",
    difficulty: "Medium",
    question: "What is the `configMapGenerator` feature in `kustomization.yaml`?",
    options: [
      "A tool that deletes unused ConfigMaps",
      "A generator that creates ConfigMaps from files/literals and appends a content hash to their name so Deployments automatically roll out on config changes",
      "A UI form for ConfigMaps",
      "A Secret encryption tool"
    ],
    answer: 1,
    explanation: "Appending a content hash to generated ConfigMap/Secret names forces Kubernetes Deployments referencing them to trigger a new rolling update when config changes.",
    reference: "Kustomize Generators"
  },
  {
    id: "KCNA-289",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Medium",
    question: "What is `Crossplane` in the CNCF ecosystem?",
    options: [
      "A container image builder",
      "A CNCF control plane framework that lets you provision and manage cloud infrastructure (RDS, S3, VPCs) using Kubernetes CRDs and GitOps",
      "A service mesh",
      "A logging agent"
    ],
    answer: 1,
    explanation: "Crossplane extends Kubernetes into a universal control plane so cloud resources can be declared and reconciled alongside Kubernetes workloads.",
    reference: "CNCF Projects - Crossplane"
  },
  {
    id: "KCNA-290",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "When debugging a Pod that has no shell (`/bin/sh`) because it uses a distroless image, what is the recommended Kubernetes command?",
    options: [
      "kubectl exec -it <pod> -- bash",
      "kubectl debug -it <pod> --image=busybox --target=<container>",
      "kubectl ssh <pod>",
      "kubectl logs --shell <pod>"
    ],
    answer: 1,
    explanation: "kubectl debug attaches an ephemeral debugging container (with tools like curl, netcat, ps) into the running Pod's namespaces.",
    reference: "kubectl debug"
  },
  {
    id: "KCNA-291",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Easy",
    question: "Which stage of a cloud-native CI/CD pipeline typically runs unit tests, builds the OCI container image, and scans it for vulnerabilities?",
    options: [
      "Continuous Integration (CI)",
      "Continuous Monitoring",
      "Node Provisioning",
      "Service Mesh Routing"
    ],
    answer: 0,
    explanation: "CI automates code validation, testing, image building, vulnerability scanning, and pushing the signed artifact to a registry.",
    reference: "CI/CD Pipeline Stages"
  },
  {
    id: "KCNA-292",
    domain: "Cloud Native Application Delivery",
    topic: "Deployment Strategies",
    difficulty: "Medium",
    question: "What is 'Shadow Traffic' (Traffic Mirroring) in application delivery?",
    options: [
      "Blocking all external traffic",
      "Asynchronously copying live production requests to a new version of a service without affecting the response returned to the user",
      "Running Pods without Services",
      "Encrypting DNS queries"
    ],
    answer: 1,
    explanation: "Traffic mirroring (supported by Envoy/Istio) tests a new version under real production load without any user-facing impact.",
    reference: "Deployment & Testing Strategies"
  },
  {
    id: "KCNA-293",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Easy",
    question: "Which command upgrades an existing Helm release or installs it if it does not yet exist?",
    options: [
      "helm apply",
      "helm upgrade --install <release> <chart>",
      "helm push <release>",
      "helm sync <release>"
    ],
    answer: 1,
    explanation: "helm upgrade --install (often used in CI/CD) is idempotent: it installs on first run and upgrades on subsequent runs.",
    reference: "Helm CLI"
  },
  {
    id: "KCNA-294",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Medium",
    question: "How should sensitive Secrets be stored when using GitOps (since raw Kubernetes Secrets in Git are only base64-encoded)?",
    options: [
      "Commit plain-text passwords directly to public Git",
      "Use tools like Sealed Secrets, SOPS (encrypted in Git), or External Secrets Operator (fetching from Vault/AWS Secrets Manager)",
      "Disable Secrets completely",
      "Store them in ConfigMaps"
    ],
    answer: 1,
    explanation: "GitOps requires encrypting secrets at rest in Git (Sealed Secrets / SOPS) or referencing external secret stores via External Secrets Operator.",
    reference: "GitOps Secrets Management"
  },
  {
    id: "KCNA-295",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "What is the 'Adapter' pattern in multi-container Pods?",
    options: [
      "A container that standardizes or transforms output/metrics from the main container into a uniform format expected by external tools",
      "A container that runs before the main container",
      "A hardware network adapter",
      "A container that scales the Deployment"
    ],
    answer: 0,
    explanation: "An Adapter container normalizes heterogeneous app outputs (e.g., converting custom app logs or metrics into Prometheus format).",
    reference: "Multi-Container Pod Patterns"
  },
  {
    id: "KCNA-296",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "What is the 'Ambassador' pattern in multi-container Pods?",
    options: [
      "A container that proxies network connections from the main container to external services (e.g., local proxy handling sharding or TLS to a remote DB)",
      "A container that collects node metrics",
      "A container that runs CronJobs",
      "A container that deletes evicted Pods"
    ],
    answer: 0,
    explanation: "An Ambassador container acts as a local outbound proxy on localhost, simplifying how the main app connects to external or sharded services.",
    reference: "Multi-Container Pod Patterns"
  },
  {
    id: "KCNA-297",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Medium",
    question: "Why is `kubectl diff -f manifest.yaml` useful in a CI/CD pipeline?",
    options: [
      "It compares two container images",
      "It previews the exact changes that `kubectl apply` would make against the live cluster state",
      "It formats YAML indentation",
      "It restarts failing Pods"
    ],
    answer: 1,
    explanation: "kubectl diff runs a server-side dry-run and outputs a unified diff between your local manifest and the live object.",
    reference: "kubectl diff"
  },
  {
    id: "KCNA-298",
    domain: "Cloud Native Application Delivery",
    topic: "Operators",
    difficulty: "Medium",
    question: "What is the Operator Capability Model's highest maturity level (Level 5)?",
    options: [
      "Basic Install",
      "Auto Pilot (automated horizontal/vertical scaling, auto-config tuning, anomaly detection)",
      "Seamless Upgrades",
      "Full Lifecycle"
    ],
    answer: 1,
    explanation: "The 5 Operator capability levels are: 1) Basic Install, 2) Seamless Upgrades, 3) Full Lifecycle, 4) Deep Insights, 5) Auto Pilot.",
    reference: "Operator Capability Levels"
  },
  {
    id: "KCNA-299",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Easy",
    question: "Which file in a Helm Chart directory stores metadata about the chart such as `name`, `version`, and `appVersion`?",
    options: ["values.yaml", "Chart.yaml", "README.md", "metadata.json"],
    answer: 1,
    explanation: "Chart.yaml is required in every Helm chart and defines chart name, semantic version, dependencies, and appVersion.",
    reference: "Helm Chart.yaml"
  },
  {
    id: "KCNA-300",
    domain: "Cloud Native Application Delivery",
    topic: "Deployment Strategies",
    difficulty: "Easy",
    question: "Which Kubernetes Deployment update strategy guarantees zero downtime when configured with `maxUnavailable: 0` and proper `readinessProbe`s?",
    options: ["Recreate", "RollingUpdate", "DeleteAll", "Manual"],
    answer: 1,
    explanation: "RollingUpdate with maxUnavailable: 0 and readinessProbes waits for new Pods to pass readiness before terminating old Pods.",
    reference: "Zero-Downtime Deployments"
  },
  {
    id: "KCNA-301",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "If you update a `ConfigMap` that is injected into a Pod via `envFrom`, will the running container automatically see the new environment variable values?",
    options: [
      "Yes, immediately",
      "No, environment variables are only read at container startup; the Pod must be restarted to pick up changes",
      "Yes, after 30 seconds",
      "Only if restartPolicy is Never"
    ],
    answer: 1,
    explanation: "Process environment variables in Linux cannot be updated externally after process start; volume-mounted ConfigMaps update, but env vars require a Pod rollout.",
    reference: "ConfigMaps & Pods"
  },
  {
    id: "KCNA-302",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Easy",
    question: "What happens if an engineer runs `kubectl scale deployment/web --replicas=10` manually in a cluster managed by Argo CD with `selfHeal: true`?",
    options: [
      "Argo CD updates Git to 10 replicas",
      "Argo CD detects the drift from Git and automatically reverts the Deployment back to the replica count specified in Git",
      "Argo CD deletes the Deployment",
      "Nothing happens"
    ],
    answer: 1,
    explanation: "With selfHeal enabled, the GitOps controller continuously enforces Git as the single source of truth and reverts out-of-band manual changes.",
    reference: "Argo CD Automated Sync"
  },
  {
    id: "KCNA-303",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Medium",
    question: "What is `Buildpacks` (Cloud Native Buildpacks, CNCF project) used for?",
    options: [
      "Transforming application source code directly into OCI container images without needing to write a Dockerfile",
      "Packing multiple clusters into one VM",
      "Managing Helm repositories",
      "Scanning network traffic"
    ],
    answer: 0,
    explanation: "Cloud Native Buildpacks inspect source code, detect language/runtime dependencies, and produce secure, layered OCI images automatically.",
    reference: "CNCF Projects - Buildpacks"
  },
  {
    id: "KCNA-304",
    domain: "Cloud Native Application Delivery",
    topic: "Kustomize",
    difficulty: "Medium",
    question: "In Kustomize, what is the difference between a `base` and an `overlay`?",
    options: [
      "Base holds common shared manifests; Overlays reference the base and apply environment-specific patches (dev, staging, prod)",
      "Overlay is for Helm; Base is for Terraform",
      "Base is deployed to prod; Overlay is deleted",
      "They are identical"
    ],
    answer: 0,
    explanation: "Kustomize promotes DRY configuration by keeping shared YAML in `base/` and environment overrides in `overlays/dev`, `overlays/prod`, etc.",
    reference: "Kustomize Structure"
  },
  {
    id: "KCNA-305",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Easy",
    question: "Which command copies a file from your local machine into a running container in Kubernetes?",
    options: [
      "kubectl cp local.txt my-pod:/tmp/local.txt",
      "kubectl scp local.txt my-pod:/tmp/",
      "kubectl upload local.txt my-pod",
      "kubectl push local.txt my-pod"
    ],
    answer: 0,
    explanation: "kubectl cp copies files and directories to and from containers (requires `tar` binary inside the container).",
    reference: "kubectl cp"
  },
  {
    id: "KCNA-306",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Medium",
    question: "What is `Artifact Hub`?",
    options: [
      "A local Docker cache",
      "A CNCF web-based hub for discovering, installing, and publishing cloud-native packages (Helm charts, OPA policies, Operators, Falco rules)",
      "A Git hosting provider",
      "A Kubernetes dashboard"
    ],
    answer: 1,
    explanation: "Artifact Hub is the central CNCF catalog for Helm charts, Kustomize packages, OLM Operators, Tekton tasks, and security policies.",
    reference: "CNCF Projects - Artifact Hub"
  },
  {
    id: "KCNA-307",
    domain: "Cloud Native Application Delivery",
    topic: "Deployment Strategies",
    difficulty: "Medium",
    question: "What is a major risk of using the `Recreate` deployment strategy in production?",
    options: [
      "It doubles cloud compute costs",
      "It causes guaranteed downtime while all old Pods are terminated before new Pods become Ready",
      "It leaves old Pods running forever",
      "It requires Istio"
    ],
    answer: 1,
    explanation: "Because Recreate terminates all existing Pods first, there is a period with zero serving Pods until new Pods start and pass readiness.",
    reference: "Deployment Strategies"
  },
  {
    id: "KCNA-308",
    domain: "Cloud Native Application Delivery",
    topic: "Operators",
    difficulty: "Easy",
    question: "How do users interact with an application managed by a Kubernetes Operator?",
    options: [
      "By SSHing into the Pod",
      "Declaratively, by creating/updating Custom Resources (e.g., `kind: PostgresCluster`) via `kubectl` or GitOps",
      "By editing etcd directly",
      "By running Bash scripts on every node"
    ],
    answer: 1,
    explanation: "Operators expose domain-specific CRDs so users manage complex apps declaratively just like native Kubernetes resources.",
    reference: "Operator Pattern"
  },
  {
    id: "KCNA-309",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "Why should applications running in Kubernetes handle `SIGTERM` gracefully?",
    options: [
      "To finish in-flight HTTP requests and close database connections cleanly before `SIGKILL` arrives",
      "To prevent kube-scheduler from moving the Pod",
      "To automatically scale up replicas",
      "To bypass RBAC"
    ],
    answer: 0,
    explanation: "Graceful shutdown on SIGTERM prevents dropped user requests and corrupted transactions during rolling updates or node drains.",
    reference: "Pod Termination"
  },
  {
    id: "KCNA-310",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Medium",
    question: "What is `Flux` in the CNCF ecosystem?",
    options: [
      "A container runtime",
      "A set of continuous and progressive delivery controllers for Kubernetes that sync Git repositories, Helm charts, and OCI artifacts",
      "A network load balancer",
      "A distributed tracing backend"
    ],
    answer: 1,
    explanation: "Flux (CNCF Graduated) is a GitOps toolkit (source-controller, kustomize-controller, helm-controller) for automated cluster reconciliation.",
    reference: "CNCF Projects - Flux"
  },
  {
    id: "KCNA-311",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Medium",
    question: "What is `Dagger` or `Earthly` or `Kaniko` commonly used for in Kubernetes-based CI?",
    options: [
      "Building container images securely inside Kubernetes Pods without requiring a privileged Docker daemon (`docker.sock`)",
      "Scheduling Pods",
      "Replacing CoreDNS",
      "Managing PersistentVolumes"
    ],
    answer: 0,
    explanation: "Tools like Kaniko and BuildKit rootless build OCI images in user space inside Pods without exposing the insecure host Docker socket.",
    reference: "Cloud Native Image Building"
  },
  {
    id: "KCNA-312",
    domain: "Cloud Native Application Delivery",
    topic: "Helm",
    difficulty: "Medium",
    question: "Which command checks a Helm chart for formatting, schema, and best-practice issues before packaging?",
    options: ["helm lint", "helm check", "helm validate", "helm audit"],
    answer: 0,
    explanation: "helm lint <chart-dir> runs static checks on Chart.yaml, values.yaml, and templates.",
    reference: "Helm CLI"
  },
  {
    id: "KCNA-313",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Easy",
    question: "In Twelve-Factor App principles, how should application configuration that varies between deploys (staging, prod) be stored?",
    options: [
      "Hardcoded inside the container image",
      "In the environment (e.g., environment variables or mounted ConfigMaps/Secrets)",
      "In Git commit messages",
      "In Pod annotations only"
    ],
    answer: 1,
    explanation: "Twelve-Factor Factor III states strict separation of config from code, storing environment-specific config in environment variables or mounted config.",
    reference: "Twelve-Factor App"
  },
  {
    id: "KCNA-314",
    domain: "Cloud Native Application Delivery",
    topic: "CI/CD",
    difficulty: "Easy",
    question: "What is a 'Rollback' in application delivery?",
    options: [
      "Deleting the entire Kubernetes cluster",
      "Reverting an application to a known-good previous version/revision after a failed or degraded deployment",
      "Scaling replicas to zero",
      "Restarting kubelet"
    ],
    answer: 1,
    explanation: "Fast, reliable rollbacks (via `kubectl rollout undo`, `helm rollback`, or `git revert` in GitOps) minimize Mean Time to Recovery (MTTR).",
    reference: "Application Delivery"
  },
  {
    id: "KCNA-315",
    domain: "Cloud Native Application Delivery",
    topic: "Debugging & Lifecycle",
    difficulty: "Medium",
    question: "What happens if an `initContainer` fails and the Pod's `restartPolicy` is `Always`?",
    options: [
      "Kubernetes skips the initContainer and starts the main container",
      "Kubernetes repeatedly restarts the Pod's initContainer until it succeeds",
      "The Pod enters Succeeded phase",
      "The Deployment deletes itself"
    ],
    answer: 1,
    explanation: "If an initContainer fails, kubelet restarts it (with backoff) until it succeeds; app containers never start until all initContainers succeed.",
    reference: "Init Containers"
  },
  {
    id: "KCNA-316",
    domain: "Cloud Native Application Delivery",
    topic: "GitOps",
    difficulty: "Medium",
    question: "Which CNCF project provides a unified developer portal / Internal Developer Platform (IDP) catalog built around software templates and Kubernetes?",
    options: ["Backstage", "Jaeger", "Rook", "etcd"],
    answer: 0,
    explanation: "Backstage (created by Spotify, CNCF Incubating) is an open framework for building Internal Developer Portals with software catalogs and templates.",
    reference: "CNCF Projects - Backstage"
  }
);
