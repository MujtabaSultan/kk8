window.KCNA_QUESTIONS.push(
  {
    id: "KCNA-317",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Easy",
    question: "What are the Three Pillars of Observability in cloud-native systems?",
    options: [
      "Metrics, Logs, and Traces",
      "CPU, Memory, and Disk",
      "Pods, Services, and Ingress",
      "Build, Test, and Deploy"
    ],
    answer: 0,
    explanation: "Observability relies on Metrics (numeric time-series), Logs (timestamped event records), and Distributed Traces (end-to-end request flows across services).",
    reference: "Cloud Native Observability"
  },
  {
    id: "KCNA-318",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Easy",
    question: "Which CNCF-graduated project is the standard for cloud-native time-series metrics collection and alerting?",
    options: ["Jaeger", "Prometheus", "Fluentd", "Linkerd"],
    answer: 1,
    explanation: "Prometheus scrapes HTTP `/metrics` endpoints (pull model), stores time-series data, supports PromQL queries, and integrates with Alertmanager.",
    reference: "CNCF Projects - Prometheus"
  },
  {
    id: "KCNA-319",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Medium",
    question: "By default, which model does Prometheus use to collect metrics from targets?",
    options: [
      "Pull model (scraping HTTP endpoints exposed by targets or exporters)",
      "Push model via SMTP",
      "SNMP traps",
      "Reading container stdout logs"
    ],
    answer: 0,
    explanation: "Prometheus pulls/scrapes metrics over HTTP at configured intervals (with Pushgateway available for short-lived batch jobs).",
    reference: "Prometheus Architecture"
  },
  {
    id: "KCNA-320",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Easy",
    question: "Which CNCF project is a vendor-neutral open-source observability framework providing APIs, SDKs, and Collectors for metrics, logs, and traces?",
    options: ["OpenTelemetry (OTel)", "Envoy", "Harbor", "Keda"],
    answer: 0,
    explanation: "OpenTelemetry (formed by merging OpenTracing and OpenCensus) standardizes telemetry instrumentation and collection across languages and backends.",
    reference: "CNCF Projects - OpenTelemetry"
  },
  {
    id: "KCNA-321",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Easy",
    question: "Which CNCF-graduated project is specifically designed for distributed tracing across microservices?",
    options: ["Jaeger", "Fluent Bit", "CoreDNS", "Falco"],
    answer: 0,
    explanation: "Jaeger tracks requests as they propagate across distributed microservices, helping pinpoint latency bottlenecks and failures.",
    reference: "CNCF Projects - Jaeger"
  },
  {
    id: "KCNA-322",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Easy",
    question: "Which CNCF-graduated project is a unified logging layer for collecting, parsing, and forwarding logs from Kubernetes nodes?",
    options: ["Fluentd (and Fluent Bit)", "Prometheus", "Argo CD", "Knative"],
    answer: 0,
    explanation: "Fluentd and its lightweight C-based counterpart Fluent Bit are widely deployed as DaemonSets to collect container logs and ship them to backends.",
    reference: "CNCF Projects - Fluentd"
  },
  {
    id: "KCNA-323",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Easy",
    question: "What is Grafana primarily used for in a Kubernetes observability stack?",
    options: [
      "Scraping container metrics",
      "Visualizing metrics, logs, and traces from data sources like Prometheus, Loki, and Jaeger in interactive dashboards",
      "Running container workloads",
      "Managing RBAC policies"
    ],
    answer: 1,
    explanation: "Grafana is a visualization and dashboarding platform that queries Prometheus, Loki, Tempo/Jaeger, and other telemetry stores.",
    reference: "Observability Stack"
  },
  {
    id: "KCNA-324",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Medium",
    question: "In Site Reliability Engineering (SRE) and cloud-native observability, what is the difference between an SLI, SLO, and SLA?",
    options: [
      "SLI is the measured metric (e.g., latency); SLO is the internal reliability target (e.g., 99.9%); SLA is the external legal/business contract with consequences",
      "SLA is an internal metric; SLI is the contract",
      "They are three types of Kubernetes Services",
      "SLO only applies to storage"
    ],
    answer: 0,
    explanation: "SLI (Indicator) measures service behavior, SLO (Objective) sets the target goal, and SLA (Agreement) is the customer-facing contract.",
    reference: "SRE & Observability"
  },
  {
    id: "KCNA-325",
    domain: "Cloud Native Architecture",
    topic: "Autoscaling",
    difficulty: "Easy",
    question: "What does the HorizontalPodAutoscaler (HPA) do in Kubernetes?",
    options: [
      "Increases the CPU and memory limits of existing Pods in-place",
      "Automatically scales the number of Pod replicas in a Deployment/ReplicaSet/StatefulSet based on observed CPU, memory, or custom metrics",
      "Adds new worker nodes to the cloud provider",
      "Moves Pods between namespaces"
    ],
    answer: 1,
    explanation: "HPA adjusts `spec.replicas` horizontally based on target utilization or custom/external metrics.",
    reference: "Autoscaling - HPA"
  },
  {
    id: "KCNA-326",
    domain: "Cloud Native Architecture",
    topic: "Autoscaling",
    difficulty: "Medium",
    question: "How does the VerticalPodAutoscaler (VPA) differ from the HorizontalPodAutoscaler (HPA)?",
    options: [
      "VPA adjusts CPU and memory requests/limits of Pods rather than changing the replica count",
      "VPA adds more worker nodes",
      "VPA only scales DaemonSets",
      "VPA scales Ingress bandwidth"
    ],
    answer: 0,
    explanation: "VPA right-sizes container resource requests/limits based on historical usage (vertical scaling), whereas HPA changes replica count (horizontal scaling).",
    reference: "Autoscaling - VPA"
  },
  {
    id: "KCNA-327",
    domain: "Cloud Native Architecture",
    topic: "Autoscaling",
    difficulty: "Medium",
    question: "What is `KEDA` (Kubernetes Event-driven Autoscaling)?",
    options: [
      "A CNCF-graduated autoscaler that scales workloads (including down to 0) based on external event sources like Kafka lag, RabbitMQ queues, or HTTP requests",
      "A container runtime",
      "A replacement for kube-apiserver",
      "A DNS server"
    ],
    answer: 0,
    explanation: "KEDA extends Kubernetes HPA to drive scaling from 60+ external event sources (queues, streams, databases) and supports scale-to-zero.",
    reference: "CNCF Projects - KEDA"
  },
  {
    id: "KCNA-328",
    domain: "Cloud Native Architecture",
    topic: "Service Mesh",
    difficulty: "Easy",
    question: "What is a Service Mesh (such as Istio or Linkerd)?",
    options: [
      "A physical network switch",
      "A dedicated infrastructure layer for handling service-to-service communication, providing mTLS, traffic splitting, retries, and telemetry without changing app code",
      "A replacement for Kubernetes Services",
      "A container image registry"
    ],
    answer: 1,
    explanation: "Service meshes offload cross-cutting networking concerns (mTLS, observability, circuit breaking, canary routing) from application code to proxies (or ambient nodes).",
    reference: "Service Mesh Concepts"
  },
  {
    id: "KCNA-329",
    domain: "Cloud Native Architecture",
    topic: "Service Mesh",
    difficulty: "Medium",
    question: "Which CNCF-graduated high-performance Layer 7 proxy is used as the data plane by Istio and many API gateways?",
    options: ["Envoy", "HAProxy", "CoreDNS", "Fluentd"],
    answer: 0,
    explanation: "Envoy Proxy is a CNCF-graduated C++ L4/L7 proxy widely used as the data plane in Istio, Contour, and Ambassador.",
    reference: "CNCF Projects - Envoy"
  },
  {
    id: "KCNA-330",
    domain: "Cloud Native Architecture",
    topic: "Service Mesh",
    difficulty: "Medium",
    question: "In a sidecar-based Service Mesh, what are the two main planes?",
    options: [
      "Build Plane and Run Plane",
      "Control Plane (configures policies/certs) and Data Plane (proxies that intercept and route actual Pod traffic)",
      "Storage Plane and Compute Plane",
      "Ingress Plane and Egress Plane"
    ],
    answer: 1,
    explanation: "The Control Plane (e.g., istiod) distributes routing rules and certificates; the Data Plane (e.g., Envoy sidecars) handles packet/request forwarding.",
    reference: "Service Mesh Architecture"
  },
  {
    id: "KCNA-331",
    domain: "Cloud Native Architecture",
    topic: "Serverless",
    difficulty: "Easy",
    question: "What is Serverless / FaaS (Function-as-a-Service) in the cloud-native ecosystem?",
    options: [
      "Running applications without any physical servers existing anywhere",
      "An execution model where developers deploy functions/containers without managing underlying servers, featuring event-driven triggers, auto-scaling, and scale-to-zero",
      "Running static HTML files only",
      "Disabling Kubernetes worker nodes"
    ],
    answer: 1,
    explanation: "Serverless abstracts server management away and scales compute dynamically on demand (including scaling to zero when idle).",
    reference: "CNCF Serverless Whitepaper"
  },
  {
    id: "KCNA-332",
    domain: "Cloud Native Architecture",
    topic: "Serverless",
    difficulty: "Medium",
    question: "Which CNCF-graduated project provides serverless workload management (Serving and Eventing) on top of Kubernetes, including scale-to-zero?",
    options: ["Knative", "Harbor", "Rook", "Vitess"],
    answer: 0,
    explanation: "Knative adds Serving (scale-to-zero HTTP autoscaling, traffic revisions) and Eventing (CloudEvents routing) on Kubernetes.",
    reference: "CNCF Projects - Knative"
  },
  {
    id: "KCNA-333",
    domain: "Cloud Native Architecture",
    topic: "Serverless",
    difficulty: "Medium",
    question: "What is `CloudEvents`?",
    options: [
      "A CNCF-graduated specification for describing event data in a common, standardized format across cloud providers and serverless platforms",
      "A Kubernetes conference",
      "A Prometheus alert rule",
      "A logging format for etcd"
    ],
    answer: 0,
    explanation: "CloudEvents standardizes event envelopes (source, type, id, data) so event producers and consumers interoperate across clouds and Knative/KEDA.",
    reference: "CNCF Projects - CloudEvents"
  },
  {
    id: "KCNA-334",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Easy",
    question: "Which of the following best defines 'Cloud Native' according to the CNCF?",
    options: [
      "Lift-and-shift of legacy monolithic VMs into a single cloud provider",
      "Building and running scalable applications in modern, dynamic environments (public, private, hybrid clouds) using containers, service meshes, microservices, immutable infrastructure, and declarative APIs",
      "Writing all applications in Go",
      "Avoiding open-source software"
    ],
    answer: 1,
    explanation: "The CNCF Cloud Native definition emphasizes loosely coupled systems that are resilient, manageable, and observable via containers, microservices, and declarative APIs.",
    reference: "CNCF Cloud Native Definition"
  },
  {
    id: "KCNA-335",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Easy",
    question: "What is a key advantage of Microservices architecture over a Monolithic architecture?",
    options: [
      "Zero network latency between components",
      "Independent deployment, scaling, and technology choice per service with smaller blast radius",
      "Simpler distributed tracing",
      "No need for CI/CD"
    ],
    answer: 1,
    explanation: "Microservices enable teams to deploy and scale individual services independently, though they introduce distributed systems complexity (networking, observability).",
    reference: "Microservices Architecture"
  },
  {
    id: "KCNA-336",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Medium",
    question: "What does 'Declarative API' mean in Kubernetes and cloud-native systems?",
    options: [
      "You tell the system step-by-step commands to execute",
      "You declare the desired end state in manifests, and controllers continuously work to converge actual state to that desired state",
      "You write SQL queries to create Pods",
      "The API only supports POST requests"
    ],
    answer: 1,
    explanation: "Declarative APIs specify 'what' the state should be rather than 'how' to reach it, enabling self-healing and idempotent reconciliation.",
    reference: "Declarative vs Imperative"
  },
  {
    id: "KCNA-337",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Medium",
    question: "What is 'Chaos Engineering' (e.g., using Chaos Mesh or LitmusChaos)?",
    options: [
      "Deploying untested code directly to production",
      "The discipline of experimenting on a system (injecting Pod kills, network latency, CPU stress) to build confidence in its resilience to turbulent conditions",
      "Disabling all liveness probes",
      "Randomly deleting etcd backups"
    ],
    answer: 1,
    explanation: "Chaos engineering proactively injects controlled faults to uncover weaknesses before real outages occur.",
    reference: "Cloud Native Resilience"
  },
  {
    id: "KCNA-338",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Medium",
    question: "What is 'FinOps' in a cloud-native Kubernetes context?",
    options: [
      "A firewall product",
      "An operational framework and cultural practice that brings financial accountability to variable cloud spend (e.g., right-sizing Pods, tracking namespace costs via OpenCost/Kubecost)",
      "A financial ledger database",
      "A Kubernetes RBAC role"
    ],
    answer: 1,
    explanation: "FinOps helps engineering and finance teams collaborate on cloud cost visibility, allocation, and optimization (e.g., using CNCF OpenCost).",
    reference: "Cloud Native FinOps"
  },
  {
    id: "KCNA-339",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Easy",
    question: "What are the three official CNCF project maturity levels?",
    options: [
      "Alpha, Beta, GA",
      "Sandbox, Incubating, Graduated",
      "Bronze, Silver, Gold",
      "Experimental, Production, Deprecated"
    ],
    answer: 1,
    explanation: "CNCF projects progress from Sandbox (early-stage) -> Incubating (growing adoption, due diligence) -> Graduated (broad adoption, governance, security audit).",
    reference: "CNCF Project Maturity"
  },
  {
    id: "KCNA-340",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Easy",
    question: "Which project was the very first to graduate from the Cloud Native Computing Foundation (CNCF)?",
    options: ["Prometheus", "Kubernetes", "Envoy", "Helm"],
    answer: 1,
    explanation: "Kubernetes was the founding and first Graduated CNCF project (2018), followed by Prometheus and Envoy.",
    reference: "CNCF History"
  },
  {
    id: "KCNA-341",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Medium",
    question: "What is the role of the CNCF Technical Oversight Committee (TOC)?",
    options: [
      "To write all Kubernetes code themselves",
      "To provide technical leadership, approve new Sandbox/Incubating/Graduated projects, and oversee TAGs",
      "To manage Linux Foundation billing",
      "To operate production clusters for members"
    ],
    answer: 1,
    explanation: "The CNCF TOC guides technical vision and evaluates projects entering and graduating within the CNCF landscape.",
    reference: "CNCF Governance"
  },
  {
    id: "KCNA-342",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Medium",
    question: "In the Kubernetes community, what is a SIG (Special Interest Group)?",
    options: [
      "A Linux termination signal",
      "A persistent community group focused on a specific area of Kubernetes (e.g., SIG-Network, SIG-Storage, SIG-Security)",
      "A private enterprise customer tier",
      "A security incident group"
    ],
    answer: 1,
    explanation: "Kubernetes development is organized into SIGs (domain areas like SIG-Node, SIG-API-Machinery) and Working Groups.",
    reference: "Kubernetes Community - SIGs"
  },
  {
    id: "KCNA-343",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Easy",
    question: "Under which open-source license is Kubernetes (and most CNCF projects) released?",
    options: ["GPLv3", "Apache License 2.0", "Proprietary Commercial", "AGPLv3"],
    answer: 1,
    explanation: "CNCF requires projects to use an OSI-approved permissive license, predominantly Apache License 2.0.",
    reference: "CNCF Licensing"
  },
  {
    id: "KCNA-344",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Medium",
    question: "What is a KEP in the Kubernetes community?",
    options: [
      "Kubernetes Encryption Protocol",
      "Kubernetes Enhancement Proposal — the formal design document process for proposing and tracking new features",
      "Kubernetes Execution Pod",
      "Key Exchange Proxy"
    ],
    answer: 1,
    explanation: "KEPs (Kubernetes Enhancement Proposals) document motivation, design, API changes, and graduation criteria for Kubernetes features.",
    reference: "Kubernetes KEPs"
  },
  {
    id: "KCNA-345",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Medium",
    question: "What is the CNCF Landscape (landscape.cncf.io)?",
    options: [
      "A Kubernetes cluster monitoring dashboard",
      "An interactive map categorizing cloud-native open-source projects and commercial offerings across runtime, orchestration, observability, and delivery",
      "A Terraform provider",
      "A certification exam simulator"
    ],
    answer: 1,
    explanation: "The CNCF Landscape organizes hundreds of cloud-native tools and projects by category and CNCF maturity status.",
    reference: "CNCF Landscape"
  },
  {
    id: "KCNA-346",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Medium",
    question: "In Prometheus, what is PromQL?",
    options: [
      "A SQL database engine",
      "Prometheus Query Language — a functional query language for selecting and aggregating time-series metric data",
      "A YAML templating language",
      "A Pod scheduling plugin"
    ],
    answer: 1,
    explanation: "PromQL lets users compute rates, percentiles, and aggregations (e.g., `rate(http_requests_total[5m])`) for dashboards and alerts.",
    reference: "Prometheus - PromQL"
  },
  {
    id: "KCNA-347",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Medium",
    question: "What is a Prometheus Exporter (such as `node_exporter`)?",
    options: [
      "A tool that deletes old metrics",
      "A helper process that translates metrics from third-party systems (Linux OS, MySQL, Redis) into Prometheus HTTP exposition format",
      "A Grafana plugin",
      "A backup tool for etcd"
    ],
    answer: 1,
    explanation: "Exporters bridge systems that don't natively expose `/metrics` by translating their stats into Prometheus format.",
    reference: "Prometheus Exporters"
  },
  {
    id: "KCNA-348",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Medium",
    question: "In distributed tracing, what is a 'Span'?",
    options: [
      "The total disk size of a cluster",
      "A single named, timed unit of work/operation within a Trace (containing start time, duration, tags, and parent span ID)",
      "A Kubernetes Namespace",
      "A type of NetworkPolicy"
    ],
    answer: 1,
    explanation: "A Trace is a tree/DAG of Spans representing an end-to-end request as it passes through multiple services.",
    reference: "Distributed Tracing - Spans"
  },
  {
    id: "KCNA-349",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Easy",
    question: "What does 'High Availability (HA)' mean in Kubernetes architecture?",
    options: [
      "Running only 1 control plane node with fast SSDs",
      "Eliminating single points of failure by running redundant control plane nodes, multi-replica workloads, and spreading across availability zones",
      "Setting `replicas: 1` on all Deployments",
      "Disabling authentication"
    ],
    answer: 1,
    explanation: "HA clusters run multiple control plane nodes (e.g., 3+ etcd/apiserver replicas behind a load balancer) and spread worker nodes across failure domains.",
    reference: "High Availability"
  },
  {
    id: "KCNA-350",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Medium",
    question: "What is 'Multi-Tenancy' in Kubernetes?",
    options: [
      "Running one Pod per node",
      "Sharing a single Kubernetes cluster among multiple teams, workloads, or customers using isolation controls (Namespaces, RBAC, NetworkPolicies, ResourceQuotas)",
      "Installing multiple container runtimes on one host",
      "Using multiple Git repositories"
    ],
    answer: 1,
    explanation: "Soft or hard multi-tenancy isolates tenants sharing a cluster via Namespaces, RBAC, NetworkPolicies, Quotas, and Pod Security Standards.",
    reference: "Kubernetes Multi-Tenancy"
  },
  {
    id: "KCNA-351",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Medium",
    question: "What is `Vitess` in the CNCF ecosystem?",
    options: [
      "A CNI plugin",
      "A CNCF-graduated database clustering system for horizontal scaling and sharding of MySQL",
      "A logging agent",
      "A CI/CD pipeline runner"
    ],
    answer: 1,
    explanation: "Vitess (originally built at YouTube) is a CNCF-graduated cloud-native solution for running massively scalable MySQL clusters.",
    reference: "CNCF Projects - Vitess"
  },
  {
    id: "KCNA-352",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Medium",
    question: "What is `SPIFFE` / `SPIRE` in cloud-native security?",
    options: [
      "A standard and runtime for issuing cryptographic workload identities (SVIDs) across heterogeneous cloud environments without static secrets",
      "A container image format",
      "A Prometheus exporter",
      "A storage driver"
    ],
    answer: 0,
    explanation: "SPIFFE/SPIRE (CNCF Graduated) provides zero-trust cryptographic workload identity for mTLS and authentication.",
    reference: "CNCF Projects - SPIFFE/SPIRE"
  },
  {
    id: "KCNA-353",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Medium",
    question: "What is `Dapr` (Distributed Application Runtime)?",
    options: [
      "A CNCF project providing portable building-block APIs (state management, pub/sub, service invocation, secrets) via a sidecar for microservices",
      "A low-level OCI container runtime",
      "A Kubernetes scheduler",
      "A DNS resolver"
    ],
    answer: 0,
    explanation: "Dapr abstracts distributed system primitives (pub/sub, state, bindings) behind HTTP/gRPC sidecar APIs.",
    reference: "CNCF Projects - Dapr"
  },
  {
    id: "KCNA-354",
    domain: "Cloud Native Architecture",
    topic: "Autoscaling",
    difficulty: "Medium",
    question: "Which metric type must be available for a basic CPU-based `HorizontalPodAutoscaler` to calculate desired replicas?",
    options: [
      "Pod `resources.requests.cpu` must be defined on containers, and Metrics Server must be running",
      "Pod `resources.limits.memory` only",
      "StorageClass `allowVolumeExpansion: true`",
      "Ingress TLS secret"
    ],
    answer: 0,
    explanation: "HPA calculates CPU utilization percentage as (current CPU usage / requested CPU), so containers must specify `resources.requests.cpu`.",
    reference: "HorizontalPodAutoscaler"
  },
  {
    id: "KCNA-355",
    domain: "Cloud Native Architecture",
    topic: "Service Mesh",
    difficulty: "Medium",
    question: "What is `Linkerd`?",
    options: [
      "A lightweight, CNCF-graduated service mesh for Kubernetes providing mTLS, observability, and traffic management",
      "A package manager for Helm",
      "A container image registry",
      "A distributed key-value store"
    ],
    answer: 0,
    explanation: "Linkerd is a CNCF-graduated service mesh known for simplicity and its Rust-based micro-proxy (linkerd2-proxy).",
    reference: "CNCF Projects - Linkerd"
  },
  {
    id: "KCNA-356",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Easy",
    question: "What is a 'stateless' application compared to a 'stateful' application in Kubernetes?",
    options: [
      "Stateless apps store session/persistent data externally (DB/cache) so any Pod replica is interchangeable; stateful apps persist local identity/data across restarts",
      "Stateless apps cannot use Services",
      "Stateful apps cannot run in containers",
      "Stateless apps never use ConfigMaps"
    ],
    answer: 0,
    explanation: "Stateless apps (Deployments) can be freely scaled, killed, and replaced; stateful apps (StatefulSets) require stable identities and persistent volumes.",
    reference: "Cloud Native Design"
  },
  {
    id: "KCNA-357",
    domain: "Cloud Native Architecture",
    topic: "Observability",
    difficulty: "Medium",
    question: "What is 'Log Aggregation' in Kubernetes?",
    options: [
      "Saving logs inside the container's writable layer forever",
      "Collecting logs from all nodes/Pods centrally into a searchable store (e.g., Elasticsearch, OpenSearch, Grafana Loki) so logs persist even after Pods are deleted",
      "Printing logs to the Kubernetes Dashboard only",
      "Disabling stderr"
    ],
    answer: 1,
    explanation: "Because Pods are ephemeral, central log aggregation is essential for debugging historical incidents and auditing.",
    reference: "Logging Architecture"
  },
  {
    id: "KCNA-358",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Easy",
    question: "What is `KubeCon + CloudNativeCon`?",
    options: [
      "A Kubernetes CLI flag",
      "The CNCF's flagship annual conference bringing together adopters and technologists from open-source and cloud-native communities",
      "A CNI plugin",
      "A container security standard"
    ],
    answer: 1,
    explanation: "KubeCon + CloudNativeCon is the premier CNCF community event held globally (North America, Europe, etc.).",
    reference: "CNCF Community"
  },
  {
    id: "KCNA-359",
    domain: "Cloud Native Architecture",
    topic: "CNCF Ecosystem & Community",
    difficulty: "Medium",
    question: "What is the `CNCF Certified Kubernetes` conformance program?",
    options: [
      "A program verifying that a Kubernetes distribution/platform passes official conformance tests (Sonobuoy) so workloads are portable across vendors",
      "A container image registry",
      "A Helm chart linter",
      "A cloud billing certification"
    ],
    answer: 0,
    explanation: "Certified Kubernetes Conformance guarantees API compatibility and workload portability across managed and self-hosted Kubernetes offerings.",
    reference: "CNCF Conformance"
  },
  {
    id: "KCNA-360",
    domain: "Cloud Native Architecture",
    topic: "Cloud Native Principles",
    difficulty: "Medium",
    question: "Why is 'Vendor Lock-in' minimized by adopting Kubernetes and CNCF open standards (OCI, CRI, CNI, CSI, OpenTelemetry)?",
    options: [
      "Because workloads and telemetry rely on open, standardized interfaces rather than proprietary cloud-specific APIs, enabling multi-cloud and hybrid portability",
      "Because CNCF bans commercial cloud providers",
      "Because Kubernetes runs without an operating system",
      "Because all clouds use the exact same hardware"
    ],
    answer: 0,
    explanation: "Open standards (OCI images, CRI runtimes, CNI networking, CSI storage, OTel observability) allow organizations to move workloads across on-prem and any cloud.",
    reference: "Cloud Native Portability"
  }
);
