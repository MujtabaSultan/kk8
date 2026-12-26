window.KCNA_QUESTIONS.push(
  {
    id: "KCNA-161",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "What is the primary purpose of a Kubernetes Service?",
    options: [
      "To store container images",
      "To provide an abstract, stable network endpoint (IP and DNS name) for accessing a dynamic set of Pods",
      "To schedule Pods onto worker nodes",
      "To encrypt etcd snapshots"
    ],
    answer: 1,
    explanation: "Pods are ephemeral and their IPs change when recreated. A Service provides a stable virtual IP and DNS name that load-balances across matching Pods.",
    reference: "Services, Load Balancing, and Networking"
  },
  {
    id: "KCNA-162",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "Which Kubernetes Service type is the default if `spec.type` is not specified?",
    options: ["NodePort", "LoadBalancer", "ClusterIP", "ExternalName"],
    answer: 2,
    explanation: "ClusterIP is the default Service type, exposing the Service on an internal cluster-only IP address.",
    reference: "Services - ServiceTypes"
  },
  {
    id: "KCNA-163",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "Which Service type exposes a Service on each Node's IP at a static port (default range 30000–32767)?",
    options: ["ClusterIP", "NodePort", "ExternalName", "Headless"],
    answer: 1,
    explanation: "NodePort allocates a port from 30000–32767 on every node and forwards traffic arriving at <NodeIP>:<NodePort> to the Service.",
    reference: "Services - NodePort"
  },
  {
    id: "KCNA-164",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "Which Service type provisions an external cloud load balancer (in supported cloud environments) to route external traffic to your Service?",
    options: ["ClusterIP", "NodePort", "LoadBalancer", "ExternalName"],
    answer: 2,
    explanation: "LoadBalancer automatically provisions a cloud provider load balancer (like AWS ELB/NLB or GCP LB) and assigns an external IP.",
    reference: "Services - LoadBalancer"
  },
  {
    id: "KCNA-165",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What does an `ExternalName` Service do?",
    options: [
      "Exposes a Pod on port 80 externally",
      "Maps a Service name to an external DNS name by returning a CNAME record without proxying",
      "Creates a public TLS certificate",
      "Assigns a hostname to a worker node"
    ],
    answer: 1,
    explanation: "ExternalName Services map a cluster service name (e.g., my-db.prod.svc.cluster.local) to an external DNS address (e.g., db.example.com) via CNAME.",
    reference: "Services - ExternalName"
  },
  {
    id: "KCNA-166",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "Which component provides internal DNS resolution for Services and Pods in modern Kubernetes clusters?",
    options: ["etcd", "CoreDNS", "kube-scheduler", "Envoy"],
    answer: 1,
    explanation: "CoreDNS is a CNCF-graduated DNS server deployed in kube-system that resolves Kubernetes Service and Pod DNS names.",
    reference: "DNS for Services and Pods"
  },
  {
    id: "KCNA-167",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What is the standard FQDN format for a Kubernetes Service named `api` in namespace `payments`?",
    options: [
      "api.payments.pod.cluster.local",
      "api.payments.svc.cluster.local",
      "payments.api.k8s.local",
      "svc.api.payments.internal"
    ],
    answer: 1,
    explanation: "Services resolve at <service-name>.<namespace>.svc.<cluster-domain> (default cluster domain is cluster.local).",
    reference: "DNS for Services and Pods"
  },
  {
    id: "KCNA-168",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "What is the purpose of an Ingress resource in Kubernetes?",
    options: [
      "To manage Layer 4 UDP packet forwarding",
      "To manage external HTTP/HTTPS (Layer 7) access to Services in a cluster, providing path/host routing and TLS termination",
      "To pull images from private registries",
      "To replace kube-proxy on worker nodes"
    ],
    answer: 1,
    explanation: "Ingress exposes HTTP and HTTPS routes from outside the cluster to internal Services based on hostnames, URL paths, and TLS rules.",
    reference: "Networking - Ingress"
  },
  {
    id: "KCNA-169",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "If you create an Ingress object in a cluster that has no Ingress Controller installed, what happens?",
    options: [
      "kube-apiserver automatically acts as the reverse proxy",
      "The Ingress resource is stored in etcd, but no traffic routing occurs until an Ingress Controller reconciles it",
      "kube-scheduler deploys NGINX automatically",
      "The API server rejects the Ingress creation"
    ],
    answer: 1,
    explanation: "An Ingress resource alone has no effect without a running Ingress Controller (such as ingress-nginx, Traefik, HAProxy, or Envoy) watching it.",
    reference: "Ingress Controllers"
  },
  {
    id: "KCNA-170",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What is the Kubernetes Gateway API?",
    options: [
      "A deprecated predecessor to Ingress",
      "A role-oriented, expressive successor to Ingress for Layer 4 and Layer 7 routing (GatewayClass, Gateway, HTTPRoute)",
      "A CLI tool for SSHing into nodes",
      "A storage interface for NFS"
    ],
    answer: 1,
    explanation: "Gateway API is the modern Kubernetes networking API standardizing L4/L7 traffic routing, splitting infrastructure (Gateway) from app routes (HTTPRoute).",
    reference: "Networking - Gateway API"
  },
  {
    id: "KCNA-171",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "What does CNI stand for in Kubernetes networking?",
    options: [
      "Cluster Node Interface",
      "Container Network Interface",
      "Cloud Native Ingress",
      "Container Namespace Isolation"
    ],
    answer: 1,
    explanation: "CNI (Container Network Interface) is a CNCF project defining a standard plugin interface for configuring network interfaces in Linux containers.",
    reference: "Cluster Networking - CNI"
  },
  {
    id: "KCNA-172",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "Which of the following are popular Kubernetes CNI plugins?",
    options: [
      "Calico, Cilium, Flannel, Weave Net",
      "Prometheus, Jaeger, Grafana",
      "Helm, Kustomize, Argo CD",
      "containerd, CRI-O, runc"
    ],
    answer: 0,
    explanation: "Calico, Cilium (eBPF-based), Flannel, and Weave Net are widely used CNI plugins that implement Pod-to-Pod networking.",
    reference: "Networking Plugins"
  },
  {
    id: "KCNA-173",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "By default, if no NetworkPolicies exist in a Kubernetes namespace, what Pod-to-Pod traffic is allowed?",
    options: [
      "All Pod-to-Pod traffic is blocked",
      "All Pods can communicate with all other Pods across namespaces without restriction",
      "Only Pods on the same node can communicate",
      "Only HTTP port 80 is allowed"
    ],
    answer: 1,
    explanation: "Kubernetes networking is open by default (non-isolated): all Pods can reach each other unless restricted by a NetworkPolicy.",
    reference: "Networking - NetworkPolicy"
  },
  {
    id: "KCNA-174",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What happens when a NetworkPolicy selects a Pod with `policyTypes: [Ingress]` and an empty `ingress: []` rule?",
    options: [
      "All incoming traffic to that Pod is allowed",
      "All incoming traffic to that Pod is denied (default-deny ingress)",
      "All outgoing traffic is blocked",
      "The Pod is deleted"
    ],
    answer: 1,
    explanation: "Once a Pod is selected by a NetworkPolicy specifying Ingress, any ingress traffic not explicitly allowed by a rule is denied.",
    reference: "Networking - NetworkPolicy"
  },
  {
    id: "KCNA-175",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "Do all CNI plugins enforce Kubernetes NetworkPolicies?",
    options: [
      "Yes, kube-proxy enforces all NetworkPolicies",
      "No, NetworkPolicy enforcement requires a CNI plugin that supports it (e.g., Calico or Cilium; basic Flannel does not)",
      "Only kubelet enforces NetworkPolicies",
      "NetworkPolicies only work with NodePort Services"
    ],
    answer: 1,
    explanation: "NetworkPolicies are implemented by the network plugin; if your CNI (like basic Flannel) lacks NetworkPolicy support, policies have no effect.",
    reference: "Networking - NetworkPolicy"
  },
  {
    id: "KCNA-176",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "In a Service definition, what is the difference between `port` and `targetPort`?",
    options: [
      "port is the port exposed by the Service; targetPort is the port on the Pod/container to forward traffic to",
      "targetPort is the NodePort; port is the Pod port",
      "port is only for UDP; targetPort is only for TCP",
      "They must always be identical"
    ],
    answer: 0,
    explanation: "Clients connect to the Service's `port`, and kube-proxy forwards traffic to `targetPort` on the backing Pods.",
    reference: "Services - Defining a Service"
  },
  {
    id: "KCNA-177",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Hard",
    question: "Which Kubernetes networking model requirement states that Pods on any node must be able to communicate with Pods on any other node without NAT?",
    options: [
      "The Zero-Trust Mesh Rule",
      "The Kubernetes IP-per-Pod Network Model",
      "The NodePort Translation Rule",
      "The Ingress Passthrough Standard"
    ],
    answer: 1,
    explanation: "Kubernetes requires that every Pod gets its own IP address and can communicate with all other Pods on any node without Network Address Translation (NAT).",
    reference: "Cluster Networking Model"
  },
  {
    id: "KCNA-178",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What is `EndpointSlice` in Kubernetes?",
    options: [
      "A slice of CPU allocated to kube-proxy",
      "A scalable, sharded object that tracks network endpoints (Pod IPs/ports) backing a Service",
      "A type of Ingress path",
      "A tool for slicing persistent volumes"
    ],
    answer: 1,
    explanation: "EndpointSlices replaced single monolithic Endpoints objects for large Services, splitting endpoints into smaller slices (default max 100 per slice) to reduce API/etcd churn.",
    reference: "Services - EndpointSlices"
  },
  {
    id: "KCNA-179",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "Which technology does Cilium use in the Linux kernel to provide high-performance networking, observability, and security?",
    options: ["iptables only", "eBPF (Extended Berkeley Packet Filter)", "OpenVSwitch", "IPsec only"],
    answer: 1,
    explanation: "Cilium leverages Linux eBPF to handle packet forwarding, load balancing (replacing kube-proxy), and L3-L7 security policies directly in kernel space.",
    reference: "CNCF Projects - Cilium"
  },
  {
    id: "KCNA-180",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "Which kube-proxy mode uses hash tables in the Linux kernel for faster Service routing in large clusters compared to sequential iptables rules?",
    options: ["userspace", "IPVS (IP Virtual Server)", "ARP", "BGP"],
    answer: 1,
    explanation: "IPVS mode uses kernel hash tables (O(1) lookup) rather than linear iptables chains, scaling much better for thousands of Services.",
    reference: "kube-proxy Modes"
  },
  {
    id: "KCNA-181",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What happens if a Service's `spec.selector` matches zero Pods?",
    options: [
      "The Service fails to create",
      "The Service is created with a ClusterIP, but its Endpoints/EndpointSlices remain empty and traffic will fail to connect",
      "Kubernetes automatically spins up a Pod",
      "Traffic is routed to kube-apiserver"
    ],
    answer: 1,
    explanation: "A Service with a non-matching selector has no ready endpoints, a common troubleshooting issue when Service selector labels don't match Pod template labels.",
    reference: "Debugging Services"
  },
  {
    id: "KCNA-182",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "How do containers in the SAME Pod communicate with each other?",
    options: [
      "Via a ClusterIP Service",
      "Via `localhost` (127.0.0.1) on their respective ports",
      "Via Ingress",
      "Via NodePort"
    ],
    answer: 1,
    explanation: "All containers in a Pod share the same network namespace and IP, so they communicate over localhost.",
    reference: "Pod Networking"
  },
  {
    id: "KCNA-183",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Easy",
    question: "What are the '4Cs of Cloud Native Security'?",
    options: [
      "Cloud, Cluster, Container, Code",
      "Compute, Cache, Control, Compliance",
      "Containers, Clusters, Certificates, Cgroups",
      "Code, Compile, Commit, CI/CD"
    ],
    answer: 0,
    explanation: "The 4Cs of Cloud Native Security are Cloud (infrastructure), Cluster (Kubernetes), Container (image/runtime), and Code (application).",
    reference: "Cloud Native Security - 4Cs"
  },
  {
    id: "KCNA-184",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Easy",
    question: "What does RBAC stand for in Kubernetes?",
    options: [
      "Resource-Based Access Control",
      "Role-Based Access Control",
      "Runtime Binary Access Control",
      "Registry-Based Authentication Check"
    ],
    answer: 1,
    explanation: "Role-Based Access Control (RBAC) regulates access to Kubernetes API resources based on the roles of individual users or ServiceAccounts.",
    reference: "Security - RBAC"
  },
  {
    id: "KCNA-185",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What is the difference between a `Role` and a `ClusterRole` in Kubernetes RBAC?",
    options: [
      "A Role is namespaced; a ClusterRole is cluster-scoped and can grant access to cluster-wide resources or across all namespaces",
      "A Role applies only to Pods; a ClusterRole applies only to Nodes",
      "ClusterRoles cannot be bound with a RoleBinding",
      "Roles are only for human users; ClusterRoles are only for ServiceAccounts"
    ],
    answer: 0,
    explanation: "Roles grant permissions within a single namespace, whereas ClusterRoles are non-namespaced and cover cluster-scoped resources (Nodes, PVs) or all namespaces.",
    reference: "Security - RBAC"
  },
  {
    id: "KCNA-186",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Which RBAC object binds a `Role` (or `ClusterRole`) to subjects within a specific namespace?",
    options: ["ClusterRoleBinding", "RoleBinding", "ServiceAccount", "AdmissionWebhook"],
    answer: 1,
    explanation: "A RoleBinding grants the permissions defined in a Role (or ClusterRole) to users, groups, or ServiceAccounts within that specific namespace.",
    reference: "Security - RBAC"
  },
  {
    id: "KCNA-187",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Easy",
    question: "What is a `ServiceAccount` in Kubernetes?",
    options: [
      "A billing account with a cloud provider",
      "An identity for processes running inside a Pod to authenticate to the Kubernetes API server",
      "A Linux user account on the worker node",
      "An external OIDC login for developers"
    ],
    answer: 1,
    explanation: "ServiceAccounts provide an identity for workloads (Pods) interacting with kube-apiserver or external systems.",
    reference: "Security - ServiceAccounts"
  },
  {
    id: "KCNA-188",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "How does Kubernetes store `Secret` data in etcd by default?",
    options: [
      "Encrypted with AES-256 automatically",
      "Base64-encoded (not encrypted at rest unless EncryptionConfiguration is explicitly configured on kube-apiserver)",
      "Hashed with SHA-256",
      "Stored in plain text on worker node /tmp"
    ],
    answer: 1,
    explanation: "By default, Secrets are only base64-encoded in etcd. Enabling Encryption at Rest (EncryptionConfiguration) and RBAC is essential for production.",
    reference: "Security - Secrets"
  },
  {
    id: "KCNA-189",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Easy",
    question: "How does a `ConfigMap` differ from a `Secret`?",
    options: [
      "ConfigMaps are for non-confidential configuration data; Secrets are intended for sensitive data like passwords, tokens, and TLS keys",
      "ConfigMaps can only be mounted as files; Secrets can only be env vars",
      "Secrets are unlimited in size; ConfigMaps are capped at 1KB",
      "ConfigMaps are cluster-scoped"
    ],
    answer: 0,
    explanation: "Both store key-value pairs (max 1MiB), but Secrets are semantically separated for sensitive data, base64-encoded, and kept in tmpfs when mounted.",
    reference: "Configuration - ConfigMaps & Secrets"
  },
  {
    id: "KCNA-190",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What are the three Pod Security Standards (PSS) profiles defined by Kubernetes?",
    options: [
      "Public, Private, Confidential",
      "Privileged, Baseline, Restricted",
      "Low, Medium, High",
      "Permissive, Enforcing, Disabled"
    ],
    answer: 1,
    explanation: "Pod Security Standards define three policies: Privileged (unrestricted), Baseline (prevents known privilege escalations), and Restricted (heavily hardened).",
    reference: "Pod Security Standards"
  },
  {
    id: "KCNA-191",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Which built-in Admission Controller enforces Pod Security Standards at the namespace level using labels like `pod-security.kubernetes.io/enforce`?",
    options: [
      "PodSecurityPolicy (PSP)",
      "Pod Security Admission (PSA)",
      "NodeRestriction",
      "ResourceQuota"
    ],
    answer: 1,
    explanation: "Pod Security Admission (PSA) replaced the deprecated PodSecurityPolicy in Kubernetes v1.25+, enforcing Privileged/Baseline/Restricted via namespace labels.",
    reference: "Pod Security Admission"
  },
  {
    id: "KCNA-192",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Which `securityContext` setting ensures a container process cannot run as the root user (UID 0)?",
    options: [
      "privileged: false",
      "runAsNonRoot: true",
      "readOnlyRootFilesystem: true",
      "allowPrivilegeEscalation: false"
    ],
    answer: 1,
    explanation: "runAsNonRoot: true instructs kubelet to validate that the container image/user does not run as UID 0, failing startup if it does.",
    reference: "Security Context"
  },
  {
    id: "KCNA-193",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What does `readOnlyRootFilesystem: true` in a container's `securityContext` do?",
    options: [
      "Prevents the container from reading ConfigMaps",
      "Mounts the container's root filesystem as read-only, preventing runtime binary tampering or arbitrary file writes",
      "Makes the PersistentVolume read-only",
      "Disables stdout logging"
    ],
    answer: 1,
    explanation: "Setting readOnlyRootFilesystem: true hardens containers against malware/exploits writing to the root filesystem (apps write temp files to mounted emptyDir).",
    reference: "Security Context"
  },
  {
    id: "KCNA-194",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "In Kubernetes API access control, what is the correct order of stages an API request passes through?",
    options: [
      "Authorization -> Authentication -> Admission Control",
      "Authentication -> Authorization -> Admission Control",
      "Admission Control -> Authentication -> Authorization",
      "Scheduling -> Authorization -> Admission Control"
    ],
    answer: 1,
    explanation: "kube-apiserver first Authenticates who you are, then Authorizes what you can do (e.g., RBAC), then runs Admission Controllers before persisting to etcd.",
    reference: "Controlling Access to the Kubernetes API"
  },
  {
    id: "KCNA-195",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Does Kubernetes itself have a built-in user database for normal human users?",
    options: [
      "Yes, stored in the Users CRD",
      "No, normal users are managed externally (X.509 client certs, OIDC, bearer tokens, webhooks), while ServiceAccounts are managed in-cluster",
      "Yes, in /etc/passwd on the control plane",
      "Yes, via ConfigMaps"
    ],
    answer: 1,
    explanation: "Kubernetes has no 'User' API object; it relies on external identity providers (OIDC, client certificates) for humans and ServiceAccounts for Pods.",
    reference: "Authentication in Kubernetes"
  },
  {
    id: "KCNA-196",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Hard",
    question: "What is `imagePullSecrets` in a PodSpec used for?",
    options: [
      "Encrypting container logs",
      "Providing registry credentials (docker-registry Secret) to kubelet so it can pull images from a private container registry",
      "Injecting API keys as environment variables",
      "Signing container images"
    ],
    answer: 1,
    explanation: "imagePullSecrets references a Secret of type kubernetes.io/dockerconfigjson containing credentials for private registries.",
    reference: "Pulling Images from Private Registries"
  },
  {
    id: "KCNA-197",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Which CNCF project is a unified policy engine using Rego or Kubernetes Admission webhooks (OPA Gatekeeper) to enforce custom guardrails?",
    options: ["Open Policy Agent (OPA)", "FluentBit", "CoreDNS", "Vitess"],
    answer: 0,
    explanation: "Open Policy Agent (OPA) / Gatekeeper is a CNCF-graduated policy engine used to validate/enforce custom rules (e.g., disallow :latest tags, require labels).",
    reference: "CNCF Projects - OPA"
  },
  {
    id: "KCNA-198",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What is mutual TLS (mTLS) in a cloud-native service mesh?",
    options: [
      "Encrypting only external browser traffic",
      "Both the client and server services present and verify X.509 certificates, providing bidirectional authentication and encrypted pod-to-pod traffic",
      "Compressing HTTP headers",
      "Using SSH tunnels for kubectl"
    ],
    answer: 1,
    explanation: "mTLS authenticates both communicating workloads and encrypts traffic in transit, commonly automated by service meshes like Istio or Linkerd.",
    reference: "Cloud Native Security - mTLS"
  },
  {
    id: "KCNA-199",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Which CNCF project automates the issuance and renewal of TLS certificates inside Kubernetes (e.g., from Let's Encrypt or Vault)?",
    options: ["cert-manager", "kube-proxy", "Helm", "Velero"],
    answer: 0,
    explanation: "cert-manager watches Ingress/Gateway/Certificate resources and automatically obtains and renews X.509 certificates stored as Kubernetes Secrets.",
    reference: "CNCF Projects - cert-manager"
  },
  {
    id: "KCNA-200",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What is SBOM in cloud-native supply chain security?",
    options: [
      "Service Backup Operation Manager",
      "Software Bill of Materials — a formal inventory of all packages, libraries, and dependencies inside a container image or artifact",
      "Secure Binary Object Mount",
      "Stateful Block Object Model"
    ],
    answer: 1,
    explanation: "An SBOM lists all software components in an artifact so teams can rapidly identify affected images when new CVEs are disclosed.",
    reference: "Supply Chain Security"
  },
  {
    id: "KCNA-201",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Which CNCF project provides runtime security monitoring by detecting anomalous system calls and container behavior using eBPF/kernel events?",
    options: ["Falco", "Harbor", "Keda", "Crossplane"],
    answer: 0,
    explanation: "Falco is a CNCF-graduated cloud-native runtime security tool that alerts on suspicious syscalls (e.g., shell spawned in container, /etc/shadow read).",
    reference: "CNCF Projects - Falco"
  },
  {
    id: "KCNA-202",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Easy",
    question: "Which principle recommends giving a ServiceAccount or user only the exact API permissions needed to perform its task?",
    options: [
      "Principle of High Availability",
      "Principle of Least Privilege",
      "Principle of Eventual Consistency",
      "Principle of Immutable Infrastructure"
    ],
    answer: 1,
    explanation: "Least Privilege minimizes blast radius by granting only the minimum required verbs and resources in RBAC Roles.",
    reference: "Security Best Practices"
  },
  {
    id: "KCNA-203",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Easy",
    question: "Why do containers inside a Pod lose their local filesystem changes when the container restarts?",
    options: [
      "Because Kubernetes deletes the node",
      "Because a container's writable layer is ephemeral and tied to the container's lifecycle",
      "Because etcd clears container files every minute",
      "Because kube-proxy resets the disk"
    ],
    answer: 1,
    explanation: "Container filesystems are ephemeral; Kubernetes Volumes decouple storage lifecycle from container restarts (and PVs decouple it from Pod lifecycle).",
    reference: "Storage - Volumes"
  },
  {
    id: "KCNA-204",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Easy",
    question: "What is an `emptyDir` volume?",
    options: [
      "A persistent cloud block disk that survives Pod deletion",
      "A temporary volume created when a Pod is assigned to a node, shared across containers in the Pod, and deleted when the Pod is removed",
      "A volume that mounts /etc/kubernetes from the host",
      "A volume backed by S3"
    ],
    answer: 1,
    explanation: "emptyDir starts empty when a Pod is scheduled, survives container crashes within that Pod, and is deleted permanently when the Pod is deleted.",
    reference: "Storage - emptyDir"
  },
  {
    id: "KCNA-205",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "Why should `hostPath` volumes generally be avoided for regular application workloads?",
    options: [
      "They are slower than network storage",
      "They tie the Pod to a specific node's filesystem and introduce security risks (potential host escape/privilege escalation)",
      "They only work on Windows nodes",
      "They cannot be read by containers"
    ],
    answer: 1,
    explanation: "hostPath mounts a file or directory from the host node's filesystem, breaking Pod portability and posing security risks (reserved mainly for node agents).",
    reference: "Storage - hostPath"
  },
  {
    id: "KCNA-206",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Easy",
    question: "What is the relationship between a `PersistentVolume` (PV) and a `PersistentVolumeClaim` (PVC)?",
    options: [
      "A PV is a cluster-level storage resource; a PVC is a user/Pod request for storage that binds to a matching PV",
      "A PVC is created by cluster admins; a PV is created inside every Pod",
      "PVs are namespaced; PVCs are cluster-scoped",
      "They are two names for the same object"
    ],
    answer: 0,
    explanation: "PVs represent actual storage pieces in the cluster (cluster-scoped), while PVCs are namespaced requests for storage capacity and access modes.",
    reference: "Storage - Persistent Volumes"
  },
  {
    id: "KCNA-207",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Easy",
    question: "What does CSI stand for in Kubernetes storage?",
    options: [
      "Cluster Storage Index",
      "Container Storage Interface",
      "Cloud Snapshot Integration",
      "Container System Isolation"
    ],
    answer: 1,
    explanation: "Container Storage Interface (CSI) is the standard plugin interface for exposing block and file storage systems to Kubernetes.",
    reference: "Storage - CSI"
  },
  {
    id: "KCNA-208",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "What is the purpose of a `StorageClass` in Kubernetes?",
    options: [
      "To classify Pods by CPU usage",
      "To define storage 'classes' (tiers like fast-ssd, standard) and enable dynamic provisioning of PersistentVolumes via a CSI provisioner",
      "To encrypt ConfigMaps",
      "To limit container image sizes"
    ],
    answer: 1,
    explanation: "StorageClasses allow dynamic provisioning: when a PVC requests a StorageClass, Kubernetes automatically creates the backing cloud/storage volume and PV.",
    reference: "Storage - StorageClasses"
  },
  {
    id: "KCNA-209",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "Which PVC Access Mode allows the volume to be mounted as read-write by a SINGLE node?",
    options: [
      "ReadWriteMany (RWX)",
      "ReadWriteOnce (RWO)",
      "ReadOnlyMany (ROX)",
      "ReadWriteOncePod (RWOP)"
    ],
    answer: 1,
    explanation: "ReadWriteOnce (RWO) allows read-write mounting by a single node (typical for cloud block storage like EBS or GCE PD).",
    reference: "Persistent Volumes - Access Modes"
  },
  {
    id: "KCNA-210",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "Which PVC Access Mode allows multiple Pods across DIFFERENT nodes to mount and write to the same volume simultaneously (e.g., via NFS or CephFS)?",
    options: [
      "ReadWriteOnce (RWO)",
      "ReadWriteMany (RWX)",
      "ReadOnlyMany (ROX)",
      "SingleNodeWrite"
    ],
    answer: 1,
    explanation: "ReadWriteMany (RWX) permits simultaneous read-write access from multiple nodes, typically backed by shared filesystems like NFS, EFS, or CephFS.",
    reference: "Persistent Volumes - Access Modes"
  },
  {
    id: "KCNA-211",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "What are the valid `persistentVolumeReclaimPolicy` values for a PersistentVolume?",
    options: [
      "Retain, Delete, (and legacy Recycle)",
      "Keep, Destroy, Archive",
      "Backup, Purge, Snapshot",
      "Save, Format, Move"
    ],
    answer: 0,
    explanation: "When a PVC is deleted, Retain keeps the PV and underlying data for manual recovery, while Delete removes both the PV and the external storage asset.",
    reference: "Persistent Volumes - Reclaim Policy"
  },
  {
    id: "KCNA-212",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Hard",
    question: "In a StorageClass, what does `volumeBindingMode: WaitForFirstConsumer` do?",
    options: [
      "Deletes the volume if no Pod uses it within 60 seconds",
      "Delays binding and provisioning of the PV until a Pod using the PVC is scheduled, ensuring the volume is created in the same availability zone as the Pod",
      "Forces all Pods to share one PV",
      "Disables dynamic provisioning"
    ],
    answer: 1,
    explanation: "WaitForFirstConsumer prevents topology mismatches (like creating an EBS volume in us-east-1a when the Pod's node affinity requires us-east-1b).",
    reference: "StorageClasses - Volume Binding Mode"
  },
  {
    id: "KCNA-213",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Easy",
    question: "A Pod is stuck in `ImagePullBackOff` (or `ErrImagePull`). What is the most likely cause?",
    options: [
      "The Pod's livenessProbe failed",
      "kubelet cannot pull the container image (e.g., typo in image name/tag, missing imagePullSecret, or network/registry issue)",
      "The cluster has no StorageClass",
      "kube-scheduler is down"
    ],
    answer: 1,
    explanation: "ImagePullBackOff means the container runtime failed to pull the specified image and is backing off before retrying.",
    reference: "Troubleshooting Pods"
  },
  {
    id: "KCNA-214",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Easy",
    question: "What does a Pod status of `CrashLoopBackOff` indicate?",
    options: [
      "The container image could not be found",
      "The container starts, crashes/exits repeatedly, and kubelet is waiting with an exponential backoff before restarting it again",
      "The Pod is waiting for a PersistentVolume",
      "The node has run out of IP addresses"
    ],
    answer: 1,
    explanation: "CrashLoopBackOff means the application inside the container is repeatedly crashing after starting. Check `kubectl logs <pod> --previous`.",
    reference: "Troubleshooting Pods"
  },
  {
    id: "KCNA-215",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "A Pod is stuck in `CreateContainerConfigError`. What is the most common reason?",
    options: [
      "The node is out of CPU",
      "The Pod references a ConfigMap or Secret (as an env var or volume) that does not exist in that namespace",
      "The container exited with code 137",
      "The Ingress controller is misconfigured"
    ],
    answer: 1,
    explanation: "CreateContainerConfigError usually occurs when kubelet cannot assemble the container config because a referenced Secret or ConfigMap is missing.",
    reference: "Troubleshooting Pods"
  },
  {
    id: "KCNA-216",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "Which exit code indicates a container was terminated due to exceeding its memory limit (OOMKilled)?",
    options: ["Exit Code 0", "Exit Code 1", "Exit Code 137", "Exit Code 255"],
    answer: 2,
    explanation: "Exit code 137 = 128 + 9 (SIGKILL), which is typically caused by the Linux OOM killer terminating the process.",
    reference: "Troubleshooting Containers"
  },
  {
    id: "KCNA-217",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Easy",
    question: "Which kubectl command is best for inspecting cluster-wide chronological warnings and scheduling failures?",
    options: [
      "kubectl get events --sort-by='.lastTimestamp'",
      "kubectl get logs --all",
      "kubectl top events",
      "kubectl explain events"
    ],
    answer: 0,
    explanation: "kubectl get events (or kubectl describe) reveals scheduling failures, image pull errors, probe failures, and volume mount issues.",
    reference: "Troubleshooting - Events"
  },
  {
    id: "KCNA-218",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "If a Pod is in `Pending` state and `kubectl describe pod` shows `pod has unbound immediate PersistentVolumeClaims`, what is the issue?",
    options: [
      "The Pod's container image is too large",
      "The PVC requested by the Pod has not bound to any PersistentVolume (e.g., no matching PV or missing StorageClass)",
      "The node's kube-proxy is crashed",
      "CoreDNS is unreachable"
    ],
    answer: 1,
    explanation: "The Pod cannot be scheduled until its referenced PVC is bound to a PV.",
    reference: "Troubleshooting Storage"
  },
  {
    id: "KCNA-219",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "A Pod is `Running` (1/1 Ready), and a Service exists, but `curl http://my-svc` times out. What is a good first diagnostic step?",
    options: [
      "Delete etcd",
      "Run `kubectl get endpoints my-svc` (or `endpointslices`) to verify that the Service selector actually matches the Pod's labels and targetPort",
      "Reinstall containerd",
      "Increase the Pod's memory limit"
    ],
    answer: 1,
    explanation: "Checking Endpoints/EndpointSlices immediately tells you whether the Service found any Ready Pods matching its selector.",
    reference: "Debugging Services"
  },
  {
    id: "KCNA-220",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "What does `kubectl get pod <name> -o jsonpath='{.status.phase}'` do?",
    options: [
      "Updates the Pod's status phase",
      "Extracts and prints only the Pod's current phase using a JSONPath expression",
      "Deletes the Pod if it is not Running",
      "Converts the Pod manifest to Helm"
    ],
    answer: 1,
    explanation: "JSONPath (-o jsonpath=...) is a powerful kubectl feature for extracting specific fields from Kubernetes API objects.",
    reference: "kubectl JSONPath"
  },
  {
    id: "KCNA-221",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "In a Service manifest, what does `sessionAffinity: ClientIP` do?",
    options: [
      "Blocks all traffic except from a single client IP",
      "Routes requests from the same client IP address to the same backing Pod",
      "Assigns the client's IP to the Pod",
      "Enables mTLS"
    ],
    answer: 1,
    explanation: "By default, Service sessionAffinity is None (random/round-robin); ClientIP provides sticky sessions based on source IP.",
    reference: "Services - Session Affinity"
  },
  {
    id: "KCNA-222",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Hard",
    question: "What does `externalTrafficPolicy: Local` on a NodePort or LoadBalancer Service accomplish?",
    options: [
      "Blocks all external traffic",
      "Routes external traffic only to Pods running on the receiving node, preserving the client's original source IP and avoiding extra node hops",
      "Converts the Service into a ClusterIP",
      "Enables DNS caching"
    ],
    answer: 1,
    explanation: "With externalTrafficPolicy: Cluster (default), SNAT hides the client IP and may hop across nodes. Local preserves source IP and avoids extra hops.",
    reference: "Services - External Traffic Policy"
  },
  {
    id: "KCNA-223",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "Which Kubernetes Ingress `pathType` matches only the exact URL path specified (e.g., `/foo` matches `/foo` but not `/foo/bar`)?",
    options: ["Prefix", "Exact", "ImplementationSpecific", "Regex"],
    answer: 1,
    explanation: "Ingress pathType supports Exact (strict match), Prefix (prefix-based match), and ImplementationSpecific.",
    reference: "Ingress - Path Types"
  },
  {
    id: "KCNA-224",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "In Kubernetes RBAC, what does `verbs: [\"get\", \"list\", \"watch\"]` on `resources: [\"pods\"]` allow?",
    options: [
      "Creating and deleting Pods",
      "Read-only access to inspect and stream changes to Pods",
      "Exec'ing into Pods",
      "Modifying Pod labels"
    ],
    answer: 1,
    explanation: "get, list, and watch are read-only verbs; create, update, patch, and delete are mutating verbs.",
    reference: "RBAC Verbs"
  },
  {
    id: "KCNA-225",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Why should `automountServiceAccountToken: false` be set on Pods that do not need to call the Kubernetes API?",
    options: [
      "To speed up DNS queries",
      "To reduce attack surface by preventing a compromised container from reading a ServiceAccount JWT token",
      "To save 500MB of RAM",
      "To allow the Pod to run as root"
    ],
    answer: 1,
    explanation: "By default, Kubernetes mounts the ServiceAccount token at /var/run/secrets/kubernetes.io/serviceaccount/token; disabling it if unused hardens the Pod.",
    reference: "ServiceAccount Token Security"
  },
  {
    id: "KCNA-226",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "Which Linux security mechanism can restrict which system calls (syscalls) a container is permitted to make?",
    options: ["seccomp (Secure Computing Mode)", "cgroups", "iptables", "CoreDNS"],
    answer: 0,
    explanation: "seccomp profiles (e.g., RuntimeDefault) filter Linux syscalls available to a container process, blocking dangerous kernel calls.",
    reference: "Security - seccomp"
  },
  {
    id: "KCNA-227",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Hard",
    question: "What is the purpose of `allowPrivilegeEscalation: false` in a container's `securityContext`?",
    options: [
      "Prevents a child process from gaining more privileges than its parent process (e.g., via setuid binaries)",
      "Prevents the Deployment from scaling up",
      "Disables RBAC for the Pod",
      "Prevents the container from opening network sockets"
    ],
    answer: 0,
    explanation: "allowPrivilegeEscalation: false sets the Linux no_new_privs bit, blocking setuid/setgid privilege escalation.",
    reference: "Security Context"
  },
  {
    id: "KCNA-228",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "Can a single Pod mount both a `ConfigMap` volume and a `PersistentVolumeClaim` volume at different `mountPath` locations?",
    options: [
      "No, a Pod can only have one volume",
      "Yes, a Pod can define multiple volumes in `spec.volumes` and mount them at distinct paths via `volumeMounts`",
      "Only in StatefulSets",
      "Only if both are ReadOnly"
    ],
    answer: 1,
    explanation: "spec.volumes is an array, allowing Pods to combine ConfigMaps, Secrets, emptyDir, and PVCs at different mountPaths.",
    reference: "Storage - Volumes"
  },
  {
    id: "KCNA-229",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "What happens when you update a `ConfigMap` that is mounted as a Volume inside a running Pod?",
    options: [
      "The Pod immediately restarts",
      "kubelet eventually updates the mounted files inside the container (unless subPath was used)",
      "The mounted files never update",
      "The ConfigMap becomes immutable"
    ],
    answer: 1,
    explanation: "Mounted ConfigMaps/Secrets are synced periodically by kubelet (note: environment variables from ConfigMaps/Secrets and subPath mounts do NOT auto-update).",
    reference: "Configuration - ConfigMaps"
  },
  {
    id: "KCNA-230",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "What is a `VolumeSnapshot` in Kubernetes?",
    options: [
      "A screenshot of the Kubernetes dashboard",
      "A point-in-time copy of a PersistentVolumeClaim managed via CSI snapshotter",
      "A backup of etcd",
      "A compressed container image"
    ],
    answer: 1,
    explanation: "CSI VolumeSnapshots allow creating point-in-time snapshots of PVCs and restoring them into new PVCs.",
    reference: "Storage - Volume Snapshots"
  },
  {
    id: "KCNA-231",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "When upgrading a Kubernetes cluster with `kubeadm`, what is the required upgrade order?",
    options: [
      "Upgrade worker nodes first, then the control plane",
      "Upgrade the control plane node(s) first, then upgrade worker nodes (kubelet/kubectl) one by one after draining",
      "Upgrade CoreDNS first, then etcd, skipping kube-apiserver",
      "Delete all Pods before upgrading"
    ],
    answer: 1,
    explanation: "Kubernetes version skew policy requires kube-apiserver to be at the newest version first, followed by other control plane components and worker nodes.",
    reference: "Cluster Upgrades"
  },
  {
    id: "KCNA-232",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "Which tool/command is used to back up and restore the `etcd` database state?",
    options: [
      "kubectl backup etcd",
      "etcdctl snapshot save / etcdctl snapshot restore",
      "kubeadm backup",
      "helm export etcd"
    ],
    answer: 1,
    explanation: "etcdctl snapshot save creates a consistent point-in-time snapshot of etcd, which can be restored with etcdctl snapshot restore.",
    reference: "Backing up an etcd cluster"
  },
  {
    id: "KCNA-233",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Easy",
    question: "Which CNCF project is widely used for backing up, restoring, and migrating Kubernetes cluster resources and persistent volumes?",
    options: ["Velero", "Prometheus", "Envoy", "Jaeger"],
    answer: 0,
    explanation: "Velero backs up Kubernetes API objects and orchestrates persistent volume snapshots for disaster recovery and cluster migration.",
    reference: "Backup & Disaster Recovery"
  },
  {
    id: "KCNA-234",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "In a NetworkPolicy, what is the difference between `podSelector` and `namespaceSelector`?",
    options: [
      "podSelector matches Pods in the same namespace; namespaceSelector matches all Pods in namespaces with matching labels",
      "namespaceSelector only works for egress",
      "podSelector selects worker nodes",
      "They are identical"
    ],
    answer: 0,
    explanation: "Using both in the same `from`/`to` array item (without a `-` separating them) acts as a logical AND; separate list items act as logical OR.",
    reference: "Networking - NetworkPolicy"
  },
  {
    id: "KCNA-235",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "Which Service type automatically allocates both a ClusterIP and a NodePort under the hood?",
    options: [
      "ExternalName",
      "LoadBalancer (which builds on NodePort and ClusterIP)",
      "Headless Service",
      "ClusterIP"
    ],
    answer: 1,
    explanation: "In Kubernetes, LoadBalancer extends NodePort, which in turn extends ClusterIP (unless allocateLoadBalancerNodePorts is disabled).",
    reference: "Services - LoadBalancer"
  },
  {
    id: "KCNA-236",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What is a `ValidatingAdmissionWebhook`?",
    options: [
      "A webhook that notifies Slack when a Pod starts",
      "An external HTTP callback invoked by kube-apiserver to accept or reject an API request based on custom policy logic",
      "A tool for validating YAML indentation locally",
      "A replacement for CoreDNS"
    ],
    answer: 1,
    explanation: "ValidatingAdmissionWebhooks inspect incoming Kubernetes objects (e.g., via OPA Gatekeeper or Kyverno) and reject non-compliant requests.",
    reference: "Dynamic Admission Control"
  },
  {
    id: "KCNA-237",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What is a `MutatingAdmissionWebhook`?",
    options: [
      "A webhook that modifies/injects fields into an incoming Kubernetes object before it is validated and persisted (e.g., injecting a service mesh sidecar)",
      "A webhook that deletes Pods",
      "A webhook that encrypts node disks",
      "A tool for mutating container images"
    ],
    answer: 0,
    explanation: "MutatingAdmissionWebhooks run before ValidatingAdmissionWebhooks and can modify objects on the fly (e.g., Istio sidecar injection).",
    reference: "Dynamic Admission Control"
  },
  {
    id: "KCNA-238",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Easy",
    question: "Which Kubernetes Secret type is specifically used to store an SSL/TLS certificate (`tls.crt`) and private key (`tls.key`)?",
    options: [
      "Opaque",
      "kubernetes.io/tls",
      "kubernetes.io/dockerconfigjson",
      "kubernetes.io/ssh-auth"
    ],
    answer: 1,
    explanation: "kubernetes.io/tls Secrets hold tls.crt and tls.key and are commonly referenced by Ingress and Gateway resources for HTTPS.",
    reference: "Secrets - TLS Secrets"
  },
  {
    id: "KCNA-239",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Easy",
    question: "What is the status of a PersistentVolume when it is available and not yet claimed by any PVC?",
    options: ["Bound", "Available", "Released", "Pending"],
    answer: 1,
    explanation: "PV lifecycle phases are Available (ready to be claimed), Bound (attached to a PVC), Released (PVC deleted, not yet reclaimed), and Failed.",
    reference: "PersistentVolumes - Phase"
  },
  {
    id: "KCNA-240",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "What happens to a PV with `persistentVolumeReclaimPolicy: Retain` after its bound PVC is deleted?",
    options: [
      "It immediately becomes Available for another PVC",
      "It transitions to `Released` and cannot be bound to another PVC until an administrator manually reclaims it",
      "It is deleted from the cloud provider",
      "It converts into a ConfigMap"
    ],
    answer: 1,
    explanation: "Retain preserves the data in the Released state so no other PVC accidentally reads previous tenant data.",
    reference: "PersistentVolumes - Reclaim"
  },
  {
    id: "KCNA-241",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Easy",
    question: "Which command streams live logs from a running Pod named `api-7d9f`?",
    options: [
      "kubectl logs -f api-7d9f",
      "kubectl tail api-7d9f",
      "kubectl stream api-7d9f",
      "kubectl watch logs api-7d9f"
    ],
    answer: 0,
    explanation: "The -f (--follow) flag streams container stdout/stderr logs in real time.",
    reference: "kubectl Logs"
  },
  {
    id: "KCNA-242",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "If `kubectl get nodes` shows a node status as `NotReady`, what is the first place to check on that node?",
    options: [
      "The `kubelet` service status and logs (`systemctl status kubelet` / `journalctl -u kubelet`), plus node disk/memory conditions",
      "The Dockerfile of running apps",
      "Helm chart templates",
      "The Ingress controller"
    ],
    answer: 0,
    explanation: "A NotReady node usually indicates kubelet has stopped, lost connectivity to kube-apiserver, or the container runtime/CNI is failing.",
    reference: "Troubleshooting Nodes"
  },
  {
    id: "KCNA-243",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "What does `kubectl debug node/<node-name> -it --image=ubuntu` do?",
    options: [
      "Reboots the node",
      "Creates a privileged Pod on the node with the host's root filesystem mounted at `/host` for node-level troubleshooting",
      "Upgrades the Linux kernel",
      "Deletes all Pods on the node"
    ],
    answer: 1,
    explanation: "kubectl debug node/<name> launches a debugging Pod on the target node without needing direct SSH access.",
    reference: "kubectl Debug"
  },
  {
    id: "KCNA-244",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What is the purpose of `kube-dns` / `CoreDNS` `ndots: 5` setting in Pod `/etc/resolv.conf`?",
    options: [
      "It limits Pods to 5 DNS queries per second",
      "It treats hostnames with fewer than 5 dots as relative names and appends search domains (like `.svc.cluster.local`) first",
      "It disables IPv6",
      "It caches DNS for 5 hours"
    ],
    answer: 1,
    explanation: "With ndots:5, short names like `my-svc` are resolved against cluster search paths before falling back to external DNS.",
    reference: "DNS for Services and Pods"
  },
  {
    id: "KCNA-245",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What is `Kyverno`?",
    options: [
      "A container runtime",
      "A Kubernetes-native policy engine (CNCF project) that validates, mutates, and generates resources using YAML policies without needing a separate policy language",
      "A distributed SQL database",
      "A Prometheus exporter"
    ],
    answer: 1,
    explanation: "Kyverno lets platform teams write policies as native Kubernetes YAML CRDs to validate, mutate, and generate cluster resources.",
    reference: "CNCF Projects - Kyverno"
  },
  {
    id: "KCNA-246",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What is `Sigstore` / `Cosign` used for in cloud-native security?",
    options: [
      "Signing and verifying container images and artifacts to ensure supply chain integrity",
      "Load balancing HTTP traffic",
      "Managing PersistentVolumes",
      "Scheduling CronJobs"
    ],
    answer: 0,
    explanation: "Sigstore/Cosign provides cryptographic signing and verification of container images and SBOMs, often paired with admission controllers.",
    reference: "Supply Chain Security"
  },
  {
    id: "KCNA-247",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Hard",
    question: "In Kubernetes RBAC, what does `resourceNames` in a Role rule allow you to do?",
    options: [
      "Rename Kubernetes objects",
      "Restrict access to only specific named instances of a resource (e.g., only ConfigMap `app-config`)",
      "Grant access to all namespaces",
      "Create new CRDs"
    ],
    answer: 1,
    explanation: "resourceNames narrows a Role rule down to specific object names rather than all objects of that resource type in the namespace.",
    reference: "RBAC - Referring to Resources"
  },
  {
    id: "KCNA-248",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "Which Kubernetes object allows you to expand the size of an existing PersistentVolumeClaim without recreating it (when supported by the StorageClass)?",
    options: [
      "Setting `allowVolumeExpansion: true` on the StorageClass and editing `spec.resources.requests.storage` on the PVC",
      "Running `kubectl scale pvc`",
      "Adding a second PVC to the same name",
      "Editing the PV status directly"
    ],
    answer: 0,
    explanation: "When the StorageClass has allowVolumeExpansion: true, increasing the PVC's storage request triggers CSI volume expansion.",
    reference: "Expanding Persistent Volumes"
  },
  {
    id: "KCNA-249",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Easy",
    question: "What does `kubectl get pods -w` do?",
    options: [
      "Shows wide output with node names",
      "Watches for real-time updates to Pods and prints changes as they happen",
      "Deletes warning Pods",
      "Writes Pod YAML to disk"
    ],
    answer: 1,
    explanation: "The -w (--watch) flag keeps the connection open and streams resource status changes live.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-250",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "If a container is `Running` but its Readiness probe is failing, what will `kubectl get pods` show in the `READY` column for a 1-container Pod?",
    options: ["1/1", "0/1", "Pending", "Error"],
    answer: 1,
    explanation: "The Pod remains in Running phase, but READY shows 0/1 and it is excluded from Service endpoints until the readinessProbe succeeds.",
    reference: "Pod Readiness"
  },
  {
    id: "KCNA-251",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Easy",
    question: "Which Kubernetes resource is used to expose multiple HTTP services under different hostnames (e.g., `api.example.com` and `web.example.com`) using a single external IP?",
    options: ["ClusterIP", "Ingress", "DaemonSet", "ConfigMap"],
    answer: 1,
    explanation: "Ingress supports name-based virtual hosting, routing different hostnames and paths through a single load balancer IP.",
    reference: "Ingress - Name Based Virtual Hosting"
  },
  {
    id: "KCNA-252",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What is a Headless Service in Kubernetes?",
    options: [
      "A Service without a `metadata.name`",
      "A Service with `spec.clusterIP: None` that does not allocate a virtual IP and instead returns Pod IPs directly via DNS",
      "A Service that only routes UDP",
      "A Service with no Ingress"
    ],
    answer: 1,
    explanation: "Setting clusterIP: None disables kube-proxy load balancing and lets clients discover individual Pod IPs directly via DNS (used by StatefulSets).",
    reference: "Services - Headless Services"
  },
  {
    id: "KCNA-253",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What is `Trivy` commonly used for in Kubernetes and CI/CD pipelines?",
    options: [
      "Container image, filesystem, and Kubernetes manifest vulnerability and misconfiguration scanning",
      "Cluster autoscaling",
      "Distributed tracing",
      "Ingress routing"
    ],
    answer: 0,
    explanation: "Trivy is a popular open-source security scanner for container images (OS packages & app dependencies), IaC, and Kubernetes manifests.",
    reference: "Container Security Scanning"
  },
  {
    id: "KCNA-254",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "What does `CIS Kubernetes Benchmark` provide?",
    options: [
      "A CPU performance benchmark tool",
      "Consensus-based security configuration guidelines for hardening Kubernetes control plane, worker nodes, etcd, and policies",
      "A container image registry",
      "A CNI plugin"
    ],
    answer: 1,
    explanation: "The Center for Internet Security (CIS) Kubernetes Benchmark defines best-practice security checks (often automated with tools like kube-bench).",
    reference: "Kubernetes Security Benchmarks"
  },
  {
    id: "KCNA-255",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Easy",
    question: "Which Kubernetes object is used to inject non-sensitive configuration files or environment variables into Pods?",
    options: ["PersistentVolume", "ConfigMap", "StorageClass", "Ingress"],
    answer: 1,
    explanation: "ConfigMaps decouple environment-specific configuration from container images, consumable as env vars, CLI args, or volume files.",
    reference: "Configuration - ConfigMaps"
  },
  {
    id: "KCNA-256",
    domain: "Container Orchestration",
    topic: "Storage",
    difficulty: "Medium",
    question: "What is `Rook` in the CNCF ecosystem?",
    options: [
      "A CI/CD runner",
      "A cloud-native storage orchestrator for Kubernetes (turning distributed storage like Ceph into self-managing Kubernetes services)",
      "A service mesh",
      "A log aggregator"
    ],
    answer: 1,
    explanation: "Rook is a CNCF-graduated storage operator that automates deployment, scaling, and recovery of Ceph storage inside Kubernetes.",
    reference: "CNCF Projects - Rook"
  },
  {
    id: "KCNA-257",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Medium",
    question: "What does `kubectl top pods --containers` display?",
    options: [
      "Container image layers",
      "Current CPU and memory usage broken down per container inside each Pod",
      "Top 10 Pod errors",
      "Container restart counts"
    ],
    answer: 1,
    explanation: "kubectl top pods --containers queries Metrics Server to show live CPU/memory consumption per container.",
    reference: "kubectl top"
  },
  {
    id: "KCNA-258",
    domain: "Container Orchestration",
    topic: "Troubleshooting",
    difficulty: "Hard",
    question: "If a Pod is stuck in `Terminating` state for a long time, what are the two most common causes?",
    options: [
      "A container is ignoring SIGTERM (waiting for terminationGracePeriodSeconds), or a Finalizer on the Pod/resource has not been cleared",
      "The image tag is :latest",
      "The Service has no selector",
      "CoreDNS is scaled to 0"
    ],
    answer: 0,
    explanation: "Pods remain Terminating while waiting for graceful shutdown, if the node is unreachable, or if a metadata.finalizers entry blocks deletion.",
    reference: "Troubleshooting Pod Termination"
  },
  {
    id: "KCNA-259",
    domain: "Container Orchestration",
    topic: "Networking",
    difficulty: "Medium",
    question: "What is `kube-proxy` NOT responsible for?",
    options: [
      "Maintaining Service-to-Pod forwarding rules on nodes",
      "Performing Layer 7 HTTP path-based routing and TLS termination (that is Ingress/Gateway's job)",
      "Handling ClusterIP virtual IPs",
      "Handling NodePort traffic"
    ],
    answer: 1,
    explanation: "kube-proxy operates at Layer 4 (TCP/UDP/SCTP) for Services; Layer 7 HTTP routing and TLS termination are handled by Ingress or Gateway controllers.",
    reference: "Services vs Ingress"
  },
  {
    id: "KCNA-260",
    domain: "Container Orchestration",
    topic: "Security",
    difficulty: "Medium",
    question: "In Kubernetes, what does `ClusterRoleBinding` grant?",
    options: [
      "Permissions defined in a ClusterRole across ALL namespaces (and for cluster-scoped resources) to the specified subjects",
      "Permissions only in the default namespace",
      "Root SSH access to all worker nodes",
      "Automatic TLS certificates"
    ],
    answer: 0,
    explanation: "ClusterRoleBinding applies a ClusterRole cluster-wide, whereas a RoleBinding referencing a ClusterRole restricts those permissions to a single namespace.",
    reference: "Security - RBAC"
  }
);
