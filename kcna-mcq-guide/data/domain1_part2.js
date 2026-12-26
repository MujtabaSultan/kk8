window.KCNA_QUESTIONS.push(
  {
    id: "KCNA-081",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Easy",
    question: "What is the simplest way to constrain a Pod to run only on nodes with a specific label (e.g., disktype=ssd)?",
    options: ["nodeSelector", "ResourceQuota", "LimitRange", "NetworkPolicy"],
    answer: 0,
    explanation: "spec.nodeSelector is a simple map of key-value pairs; the Pod is only eligible to run on nodes that have all specified labels.",
    reference: "Scheduling - nodeSelector"
  },
  {
    id: "KCNA-082",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "How do Taints and Tolerations work together in Kubernetes?",
    options: [
      "Taints are applied to Pods; Tolerations are applied to Nodes",
      "Taints are applied to Nodes to repel Pods; Tolerations are applied to Pods to allow them to schedule onto tainted Nodes",
      "Taints encrypt Pod traffic; Tolerations decrypt it",
      "Taints increase CPU limits for high-priority Pods"
    ],
    answer: 1,
    explanation: "Taints allow a node to repel a set of Pods. Only Pods with a matching toleration can be scheduled onto (or remain on) that tainted node.",
    reference: "Scheduling - Taints and Tolerations"
  },
  {
    id: "KCNA-083",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "Which Taint effect prevents new Pods without a matching toleration from being scheduled onto a node, AND evicts existing non-tolerating Pods?",
    options: ["NoSchedule", "PreferNoSchedule", "NoExecute", "EvictNow"],
    answer: 2,
    explanation: "NoExecute both blocks new Pods and evicts existing Pods that lack a matching toleration (unless tolerationSeconds delays eviction).",
    reference: "Scheduling - Taints and Tolerations"
  },
  {
    id: "KCNA-084",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "What is the difference between `requiredDuringSchedulingIgnoredDuringExecution` and `preferredDuringSchedulingIgnoredDuringExecution` in Node Affinity?",
    options: [
      "Required is a hard rule that must be met for scheduling; Preferred is a soft rule the scheduler tries to satisfy but will still schedule if unmet",
      "Preferred is strictly enforced; Required is only a hint",
      "Required applies only to DaemonSets",
      "Preferred evicts running Pods if node labels change"
    ],
    answer: 0,
    explanation: "requiredDuringScheduling... acts as a hard filter during scheduling, while preferredDuringScheduling... adds a scoring weight.",
    reference: "Scheduling - Node Affinity"
  },
  {
    id: "KCNA-085",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "Why would you use Pod Anti-Affinity?",
    options: [
      "To force all replicas of a Deployment onto the same node",
      "To spread Pod replicas across different nodes or availability zones for high availability",
      "To prevent Pods from using PersistentVolumes",
      "To disable kube-proxy on a node"
    ],
    answer: 1,
    explanation: "Pod anti-affinity prevents Pods with matching labels from being co-located in the same topology domain (e.g., kubernetes.io/hostname or topology.kubernetes.io/zone).",
    reference: "Scheduling - Pod Affinity/Anti-Affinity"
  },
  {
    id: "KCNA-086",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Hard",
    question: "What happens when you set `spec.nodeName` directly in a Pod manifest?",
    options: [
      "kube-scheduler treats it as a soft preference",
      "kube-scheduler is bypassed and the Pod is bound directly to the named node",
      "The Pod is rejected by kube-apiserver",
      "The Pod runs on all nodes simultaneously"
    ],
    answer: 1,
    explanation: "Setting spec.nodeName bypasses kube-scheduler completely; the named node's kubelet picks up the Pod directly.",
    reference: "Scheduling - nodeName"
  },
  {
    id: "KCNA-087",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "What is the purpose of a PriorityClass in Kubernetes?",
    options: [
      "To assign network QoS bandwidth limits",
      "To define integer priority values for Pods so higher-priority Pods can preempt lower-priority Pods when resources are scarce",
      "To prioritize kubectl commands in the terminal",
      "To sort namespaces alphabetically"
    ],
    answer: 1,
    explanation: "PriorityClasses map a name to an integer priority. If a high-priority Pod cannot be scheduled, the scheduler can preempt lower-priority Pods.",
    reference: "Scheduling - Pod Priority and Preemption"
  },
  {
    id: "KCNA-088",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "What are the two main phases of kube-scheduler when placing a Pod?",
    options: [
      "Authentication and Authorization",
      "Filtering (Predicates) and Scoring (Priorities)",
      "Building and Pushing",
      "Routing and Load Balancing"
    ],
    answer: 1,
    explanation: "First, Filtering eliminates nodes that cannot run the Pod (e.g., insufficient CPU or unmatched nodeSelector). Second, Scoring ranks feasible nodes.",
    reference: "Scheduling Framework"
  },
  {
    id: "KCNA-089",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Easy",
    question: "In a container's `resources` spec, what is the difference between `requests` and `limits`?",
    options: [
      "requests are used by kube-scheduler for placement; limits enforce the maximum resources a container can consume",
      "limits are used for scheduling; requests are ignored",
      "requests only apply to memory; limits only apply to CPU",
      "They are identical aliases"
    ],
    answer: 0,
    explanation: "Requests guarantee minimum resources for scheduling decisions; limits cap maximum consumption (CPU is throttled, memory exceeding limit triggers OOMKill).",
    reference: "Resource Management"
  },
  {
    id: "KCNA-090",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Medium",
    question: "What happens when a container exceeds its memory limit?",
    options: [
      "Its memory is throttled like CPU",
      "The container is terminated by the kernel OOM killer (OOMKilled)",
      "Kubernetes automatically doubles the memory limit",
      "The node shuts down"
    ],
    answer: 1,
    explanation: "Memory is incompressible; exceeding a memory limit triggers the Linux OOM killer, terminating the container with reason OOMKilled (exit code 137).",
    reference: "Resource Management"
  },
  {
    id: "KCNA-091",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Medium",
    question: "What happens when a container tries to use more CPU than its CPU limit?",
    options: [
      "It is immediately OOMKilled",
      "It is CPU-throttled by the Linux kernel CFS quota",
      "It is evicted to another node",
      "It crashes with exit code 1"
    ],
    answer: 1,
    explanation: "CPU is a compressible resource; exceeding the CPU limit results in throttling rather than container termination.",
    reference: "Resource Management"
  },
  {
    id: "KCNA-092",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Easy",
    question: "What does `cpu: 500m` mean in a Kubernetes Pod manifest?",
    options: [
      "500 Megahertz of CPU",
      "500 millicores (0.5 of a single CPU core/vCPU)",
      "500 Megabytes of L2 cache",
      "500 minutes of CPU time"
    ],
    answer: 1,
    explanation: "1 CPU unit equals 1000 millicores (1000m), so 500m equals half of one vCPU/core.",
    reference: "Resource Units"
  },
  {
    id: "KCNA-093",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Medium",
    question: "Which Kubernetes object restricts the aggregate amount of CPU, memory, or object counts that can be consumed within a single Namespace?",
    options: ["LimitRange", "ResourceQuota", "PriorityClass", "PodDisruptionBudget"],
    answer: 1,
    explanation: "ResourceQuota caps total resource consumption and object counts (e.g., max 10 Pods, max 4 CPU) across an entire Namespace.",
    reference: "Policy - ResourceQuotas"
  },
  {
    id: "KCNA-094",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Medium",
    question: "Which Kubernetes object sets default resource requests/limits and min/max constraints for individual containers or Pods in a Namespace?",
    options: ["ResourceQuota", "LimitRange", "NetworkPolicy", "StorageClass"],
    answer: 1,
    explanation: "LimitRange operates per-Pod or per-Container, injecting default requests/limits and enforcing per-container min/max bounds.",
    reference: "Policy - LimitRanges"
  },
  {
    id: "KCNA-095",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Hard",
    question: "Which Pod Quality of Service (QoS) class is assigned when every container in a Pod has memory and CPU requests equal to their limits?",
    options: ["BestEffort", "Burstable", "Guaranteed", "Reserved"],
    answer: 2,
    explanation: "A Pod gets Guaranteed QoS when every container specifies equal CPU and memory requests and limits; BestEffort has none; Burstable is anything in between.",
    reference: "Pod Quality of Service"
  },
  {
    id: "KCNA-096",
    domain: "Kubernetes Fundamentals",
    topic: "Probes",
    difficulty: "Easy",
    question: "Which probe tells kubelet whether a container is alive, and if it fails, causes kubelet to restart the container?",
    options: ["readinessProbe", "livenessProbe", "startupProbe", "healthzProbe"],
    answer: 1,
    explanation: "A failing livenessProbe triggers a container restart according to the Pod's restartPolicy, recovering from deadlocks.",
    reference: "Pod Lifecycle - Probes"
  },
  {
    id: "KCNA-097",
    domain: "Kubernetes Fundamentals",
    topic: "Probes",
    difficulty: "Easy",
    question: "What happens when a container's `readinessProbe` fails?",
    options: [
      "The container is immediately restarted",
      "The Pod's IP is removed from the Endpoints/EndpointSlices of all matching Services",
      "The entire Node is cordoned",
      "The Pod is deleted by the ReplicaSet"
    ],
    answer: 1,
    explanation: "A failed readinessProbe removes the Pod from Service load-balancing endpoints so no new traffic is sent to it until it becomes ready again.",
    reference: "Pod Lifecycle - Probes"
  },
  {
    id: "KCNA-098",
    domain: "Kubernetes Fundamentals",
    topic: "Probes",
    difficulty: "Medium",
    question: "Why would you configure a `startupProbe` for a slow-starting legacy application?",
    options: [
      "To speed up image pulls",
      "To disable liveness and readiness probes until the application has finished initializing",
      "To run a shell script before the container starts",
      "To expose the Pod on a NodePort"
    ],
    answer: 1,
    explanation: "startupProbe protects slow-starting containers from being prematurely killed by livenessProbe; liveness/readiness checks only begin after startupProbe succeeds.",
    reference: "Pod Lifecycle - Probes"
  },
  {
    id: "KCNA-099",
    domain: "Kubernetes Fundamentals",
    topic: "Probes",
    difficulty: "Medium",
    question: "Which mechanisms can a Kubernetes probe use to check a container's health?",
    options: [
      "HTTP GET, TCP Socket, Exec command, and gRPC",
      "Only HTTP GET",
      "ICMP Ping and SNMP",
      "SSH and Telnet"
    ],
    answer: 0,
    explanation: "Kubernetes probes support httpGet, tcpSocket, exec (running a command inside the container), and grpc checks.",
    reference: "Pod Lifecycle - Probes"
  },
  {
    id: "KCNA-100",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "What are the four required top-level fields in almost every Kubernetes YAML resource manifest?",
    options: [
      "apiVersion, kind, metadata, spec",
      "version, type, name, containers",
      "api, resource, namespace, data",
      "group, kind, labels, status"
    ],
    answer: 0,
    explanation: "Every standard Kubernetes object manifest requires apiVersion, kind, metadata (e.g., name/namespace), and spec (or data for ConfigMap/Secret).",
    reference: "Kubernetes Objects"
  },
  {
    id: "KCNA-101",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "Which kubectl command creates or updates resources declaratively from a YAML file?",
    options: [
      "kubectl apply -f manifest.yaml",
      "kubectl run -f manifest.yaml",
      "kubectl exec -f manifest.yaml",
      "kubectl push -f manifest.yaml"
    ],
    answer: 0,
    explanation: "kubectl apply -f declaratively creates resources if they don't exist or patches/updates them if they do.",
    reference: "Declarative Management"
  },
  {
    id: "KCNA-102",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "Which file does `kubectl` read by default to locate cluster endpoints and user credentials?",
    options: [
      "/etc/kubernetes/etcd.conf",
      "~/.kube/config",
      "/var/lib/kubelet/config.yaml",
      "~/.docker/config.json"
    ],
    answer: 1,
    explanation: "kubectl uses ~/.kube/config (or the path in the KUBECONFIG environment variable) to store clusters, users, and contexts.",
    reference: "kubeconfig"
  },
  {
    id: "KCNA-103",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "Which kubectl command switches your active cluster/namespace context?",
    options: [
      "kubectl config use-context <context-name>",
      "kubectl switch-cluster <context-name>",
      "kubectl login <context-name>",
      "kubectl set context <context-name>"
    ],
    answer: 0,
    explanation: "kubectl config use-context sets the current-context in kubeconfig.",
    reference: "kubeconfig"
  },
  {
    id: "KCNA-104",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "Which kubectl command prints documentation and field descriptions for a Kubernetes resource directly in the terminal?",
    options: [
      "kubectl help pod.spec",
      "kubectl explain pod.spec",
      "kubectl docs pod.spec",
      "kubectl info pod.spec"
    ],
    answer: 1,
    explanation: "kubectl explain <resource>.<field> fetches OpenAPI schema documentation from the API server.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-105",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "How can you generate a Pod YAML manifest using kubectl without actually creating the Pod in the cluster?",
    options: [
      "kubectl run nginx --image=nginx --dry-run=client -o yaml",
      "kubectl create nginx --preview",
      "kubectl apply --simulate nginx",
      "kubectl template pod nginx"
    ],
    answer: 0,
    explanation: "--dry-run=client -o yaml prints the generated manifest locally without sending a create request to the API server.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-106",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "Which API version is used for Deployments in modern Kubernetes releases?",
    options: ["v1", "apps/v1", "extensions/v1beta1", "batch/v1"],
    answer: 1,
    explanation: "Deployments, StatefulSets, DaemonSets, and ReplicaSets live in the apps/v1 API group.",
    reference: "Kubernetes API Groups"
  },
  {
    id: "KCNA-107",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "Which Kubernetes API group contains Jobs and CronJobs?",
    options: ["core/v1", "apps/v1", "batch/v1", "networking.k8s.io/v1"],
    answer: 2,
    explanation: "Jobs and CronJobs belong to the batch/v1 API group.",
    reference: "Kubernetes API Groups"
  },
  {
    id: "KCNA-108",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "Which kubectl command opens an interactive shell inside a running container?",
    options: [
      "kubectl ssh pod/web -- /bin/sh",
      "kubectl exec -it web -- /bin/sh",
      "kubectl attach --shell web",
      "kubectl connect web /bin/sh"
    ],
    answer: 1,
    explanation: "kubectl exec -it <pod> -- /bin/sh runs an interactive command inside the container.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-109",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "What is the difference between `kubectl create -f` and `kubectl apply -f`?",
    options: [
      "create is imperative and fails if the resource already exists; apply is declarative and creates or updates",
      "apply only works on Pods; create works on all resources",
      "create automatically commits to Git",
      "There is no difference"
    ],
    answer: 0,
    explanation: "kubectl create is an imperative command that errors on existing resources, whereas kubectl apply manages state declaratively.",
    reference: "Object Management"
  },
  {
    id: "KCNA-110",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Easy",
    question: "What does OCI stand for in the container ecosystem?",
    options: [
      "Open Cloud Infrastructure",
      "Open Container Initiative",
      "Orchestrated Container Interface",
      "Open Cluster Index"
    ],
    answer: 1,
    explanation: "The Open Container Initiative (OCI) is a Linux Foundation project that defines open industry standards for container image formats and runtimes (runc).",
    reference: "OCI Standards"
  },
  {
    id: "KCNA-111",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Easy",
    question: "Which Linux kernel features provide the primary process and resource isolation for containers?",
    options: [
      "Hypervisors and BIOS virtualization",
      "Namespaces and Control Groups (cgroups)",
      "SELinux and systemd timers only",
      "Swap partitions and cron"
    ],
    answer: 1,
    explanation: "Linux namespaces isolate what a process can see (PID, net, mnt, ipc, uts, user), while cgroups limit how much CPU, memory, and I/O it can use.",
    reference: "Container Fundamentals"
  },
  {
    id: "KCNA-112",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Easy",
    question: "How do containers differ from traditional Virtual Machines (VMs)?",
    options: [
      "Containers include a full guest OS kernel per instance; VMs share the host kernel",
      "Containers share the host OS kernel and isolate user-space processes, making them lighter and faster to start",
      "VMs cannot run Linux workloads",
      "Containers require a Type-1 hypervisor"
    ],
    answer: 1,
    explanation: "Containers share the host kernel, avoiding guest OS overhead, whereas VMs virtualize hardware and run a separate guest kernel.",
    reference: "Containers vs VMs"
  },
  {
    id: "KCNA-113",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "In a Dockerfile, what is the difference between `COPY` and `ADD`?",
    options: [
      "COPY only copies local files/directories; ADD also supports remote URLs and auto-extracting local tar archives",
      "ADD is faster and always recommended over COPY",
      "COPY runs inside the container at runtime; ADD runs at build time",
      "They are completely identical"
    ],
    answer: 0,
    explanation: "Best practice is to use COPY for simple file copying because ADD has extra implicit behavior (tar extraction and URL fetching).",
    reference: "Container Images"
  },
  {
    id: "KCNA-114",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "What is the purpose of multi-stage builds in a Dockerfile?",
    options: [
      "To run multiple containers inside one Pod",
      "To compile/build artifacts in a heavy SDK image and copy only the final binary into a minimal runtime image",
      "To push an image to multiple registries simultaneously",
      "To bypass OCI image signing"
    ],
    answer: 1,
    explanation: "Multi-stage builds drastically reduce final image size and attack surface by leaving build tools behind.",
    reference: "Container Images"
  },
  {
    id: "KCNA-115",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "In Kubernetes, which PodSpec fields override a container image's `ENTRYPOINT` and `CMD` respectively?",
    options: [
      "command and args",
      "entrypoint and cmd",
      "exec and params",
      "run and flags"
    ],
    answer: 0,
    explanation: "In Kubernetes, spec.containers[].command overrides Docker ENTRYPOINT, and spec.containers[].args overrides Docker CMD.",
    reference: "Container Command and Arguments"
  },
  {
    id: "KCNA-116",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Easy",
    question: "What is the default `imagePullPolicy` when a container image tag is `:latest` (or omitted)?",
    options: ["IfNotPresent", "Always", "Never", "OnFailure"],
    answer: 1,
    explanation: "If the tag is :latest or omitted, imagePullPolicy defaults to Always; for explicit version tags like :1.25.0, it defaults to IfNotPresent.",
    reference: "Container Images"
  },
  {
    id: "KCNA-117",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "Why is using the `:latest` image tag discouraged in production Kubernetes clusters?",
    options: [
      "It is not supported by containerd",
      "It is mutable, making deployments non-reproducible and rollbacks unreliable",
      "It doubles container memory usage",
      "It prevents HorizontalPodAutoscaler from working"
    ],
    answer: 1,
    explanation: "The :latest tag can point to different digests over time. Pinning immutable semantic tags or SHA256 digests ensures reproducibility.",
    reference: "Container Best Practices"
  },
  {
    id: "KCNA-118",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "What is a 'distroless' container image?",
    options: [
      "An image with no OS kernel",
      "An image containing only the application and its runtime dependencies, without a shell or package manager",
      "An image stored in etcd",
      "An image that runs without cgroups"
    ],
    answer: 1,
    explanation: "Distroless images minimize image size and attack surface by excluding shells (/bin/sh), package managers (apt/apk), and unnecessary utilities.",
    reference: "Container Security & Images"
  },
  {
    id: "KCNA-119",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "How are container image layers stored and combined at runtime?",
    options: [
      "As read-only layers combined with a thin writable copy-on-write (CoW) layer via a union filesystem (e.g., overlay2)",
      "As a single encrypted zip file unzipped into RAM",
      "As separate virtual disks attached via iSCSI",
      "Stored inside kube-apiserver memory"
    ],
    answer: 0,
    explanation: "Container images consist of immutable read-only layers; when started, the runtime adds an ephemeral writable layer on top using overlayfs.",
    reference: "Container Storage & Layers"
  },
  {
    id: "KCNA-120",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "What is a Pod Topology Spread Constraint used for?",
    options: [
      "To evenly distribute Pods across failure domains such as zones, regions, or nodes",
      "To limit Pod CPU usage per namespace",
      "To spread Service traffic across Ingress controllers",
      "To replicate etcd across clouds"
    ],
    answer: 0,
    explanation: "topologySpreadConstraints control how Pods are spread across your cluster among failure-domains like regions, zones, and nodes (using maxSkew).",
    reference: "Scheduling - Topology Spread"
  },
  {
    id: "KCNA-121",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "Which command shows all Pods across every namespace in the cluster?",
    options: [
      "kubectl get pods --all-namespaces (or -A)",
      "kubectl get pods --global",
      "kubectl list pods *",
      "kubectl get pods -n all"
    ],
    answer: 0,
    explanation: "The -A or --all-namespaces flag queries the resource across all namespaces.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-122",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "Which kubectl output format displays additional columns such as the Node name and Pod IP?",
    options: ["-o json", "-o wide", "-o name", "-o yaml"],
    answer: 1,
    explanation: "kubectl get pods -o wide adds extra columns including IP, NODE, NOMINATED NODE, and READINESS GATES.",
    reference: "kubectl Output"
  },
  {
    id: "KCNA-123",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "What does `kubectl port-forward pod/web 8080:80` do?",
    options: [
      "Creates a LoadBalancer Service on port 8080",
      "Forwards local port 8080 on your workstation to port 80 on the Pod for debugging",
      "Opens port 8080 on all cluster firewalls permanently",
      "Changes the container's listening port to 8080"
    ],
    answer: 1,
    explanation: "kubectl port-forward creates a temporary tunnel through the API server from localhost:8080 to port 80 on the target Pod.",
    reference: "kubectl Debugging"
  },
  {
    id: "KCNA-124",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "Which kubectl command retrieves detailed status, conditions, and recent events for a specific Pod?",
    options: [
      "kubectl get pod <name>",
      "kubectl describe pod <name>",
      "kubectl inspect pod <name>",
      "kubectl status pod <name>"
    ],
    answer: 1,
    explanation: "kubectl describe shows full configuration, container states, conditions, and recent Events associated with the resource.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-125",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "What is a CustomResourceDefinition (CRD) in Kubernetes?",
    options: [
      "A tool for customizing kubectl colors",
      "An API extension mechanism that lets you define your own custom resource types in Kubernetes",
      "A replacement for ConfigMaps",
      "A type of NetworkPolicy"
    ],
    answer: 1,
    explanation: "CRDs extend the Kubernetes API with new object kinds (e.g., Certificate, Prometheus, Application) stored in etcd and managed via kubectl.",
    reference: "Extending Kubernetes - CRDs"
  },
  {
    id: "KCNA-126",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "What does `kubectl api-resources` display?",
    options: [
      "CPU and memory usage of the API server",
      "All supported API resource types, their shortnames, API groups, and whether they are namespaced",
      "External cloud APIs connected to the cluster",
      "Active user tokens"
    ],
    answer: 1,
    explanation: "kubectl api-resources lists every resource kind registered on the cluster (including CRDs), its shortname (e.g., po, svc, deploy), and scope.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-127",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "What taint does a Kubernetes control plane node typically have by default?",
    options: [
      "node-role.kubernetes.io/control-plane:NoSchedule",
      "kubernetes.io/master:Always",
      "control-plane=locked:NoExecute",
      "kube-system=only:PreferNoSchedule"
    ],
    answer: 0,
    explanation: "Control plane nodes are tainted with node-role.kubernetes.io/control-plane:NoSchedule so regular user Pods aren't scheduled on them unless tolerated.",
    reference: "Scheduling - Control Plane Taint"
  },
  {
    id: "KCNA-128",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Hard",
    question: "What is the purpose of kube-scheduler's 'TaintToleration' and 'NodeResourcesFit'?",
    options: [
      "They are CNI plugins",
      "They are built-in scheduling plugins used during the Filtering and Scoring phases",
      "They are storage drivers",
      "They are admission webhooks for Secrets"
    ],
    answer: 1,
    explanation: "kube-scheduler uses a pluggable Scheduling Framework where plugins like NodeResourcesFit and TaintToleration filter and score candidate nodes.",
    reference: "Scheduling Framework"
  },
  {
    id: "KCNA-129",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Easy",
    question: "What is a Container Registry?",
    options: [
      "A database of running Pod IPs",
      "A service that stores and distributes container images (e.g., Docker Hub, GHCR, Harbor, ECR)",
      "A Linux kernel module for namespaces",
      "A YAML linter"
    ],
    answer: 1,
    explanation: "A container registry hosts container image repositories and serves image manifests and layers to container runtimes.",
    reference: "Container Basics"
  },
  {
    id: "KCNA-130",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "Which CNCF graduated project is an open-source container registry with vulnerability scanning, RBAC, and image replication?",
    options: ["Harbor", "Fluentd", "Linkerd", "Vitess"],
    answer: 0,
    explanation: "Harbor is a CNCF-graduated cloud-native registry that stores, signs, and scans container images and Helm charts.",
    reference: "CNCF Projects - Harbor"
  },
  {
    id: "KCNA-131",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Medium",
    question: "Which Kubernetes component must be installed in a cluster for `kubectl top nodes` and `kubectl top pods` to work?",
    options: ["Prometheus", "Metrics Server", "Jaeger", "CoreDNS"],
    answer: 1,
    explanation: "Metrics Server collects resource metrics from kubelets and exposes them via the Kubernetes Metrics API used by kubectl top and HPA.",
    reference: "Resource Metrics Pipeline"
  },
  {
    id: "KCNA-132",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "What is an Ephemeral Container in Kubernetes?",
    options: [
      "A container that runs on a CronJob schedule",
      "A temporary container injected into an existing running Pod for interactive troubleshooting (e.g., via `kubectl debug`)",
      "A container that deletes itself after 10 seconds",
      "A container without a network namespace"
    ],
    answer: 1,
    explanation: "Ephemeral containers are added to running Pods (useful when main containers are distroless and lack a shell) using kubectl debug.",
    reference: "Debugging - Ephemeral Containers"
  },
  {
    id: "KCNA-133",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "What is the role of `kube-apiserver` regarding Kubernetes API versioning (alpha, beta, stable)?",
    options: [
      "Alpha APIs are enabled by default and guaranteed never to change",
      "Stable (GA, e.g., v1) APIs are enabled by default; Alpha APIs are disabled by default and may be dropped without notice",
      "Beta APIs are never allowed in production",
      "API versions only apply to Helm charts"
    ],
    answer: 1,
    explanation: "Alpha (v1alpha1) is off by default and unstable; Beta (v1beta1) is well-tested; Stable/GA (v1) is permanent for that major version.",
    reference: "Kubernetes API Versioning"
  },
  {
    id: "KCNA-134",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "Which command shows the logs of a specific container named `sidecar` inside a multi-container Pod named `app-pod`?",
    options: [
      "kubectl logs app-pod -c sidecar",
      "kubectl logs app-pod/sidecar",
      "kubectl get logs sidecar",
      "kubectl describe app-pod --logs"
    ],
    answer: 0,
    explanation: "Use -c <container-name> with kubectl logs when a Pod has more than one container.",
    reference: "kubectl Logs"
  },
  {
    id: "KCNA-135",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "Which flag with `kubectl logs` retrieves logs from the previously terminated instance of a restarted container?",
    options: ["--old", "--previous (or -p)", "--crashed", "--history"],
    answer: 1,
    explanation: "kubectl logs <pod> -p (or --previous) fetches logs from the prior container instance, essential for debugging CrashLoopBackOff.",
    reference: "kubectl Logs"
  },
  {
    id: "KCNA-136",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Easy",
    question: "What does `128Mi` represent in a Kubernetes memory request?",
    options: [
      "128 Megabytes (10^6)",
      "128 Mebibytes (128 * 1024^2 bytes)",
      "128 Megabits",
      "128 Millibytes"
    ],
    answer: 1,
    explanation: "Kubernetes uses binary prefixes like Ki, Mi, Gi (powers of 1024) and decimal prefixes like K, M, G (powers of 1000).",
    reference: "Memory Resource Units"
  },
  {
    id: "KCNA-137",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "What does `docker build` / `nerdctl build` produce?",
    options: [
      "A running Pod",
      "An OCI-compliant container image composed of layered filesystems and metadata",
      "A Kubernetes Deployment YAML",
      "A Linux kernel binary"
    ],
    answer: 1,
    explanation: "Container image builders execute instructions in a Dockerfile/Containerfile to produce an immutable OCI/Docker image.",
    reference: "Container Images"
  },
  {
    id: "KCNA-138",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "If a Pod is stuck in `Pending` state with the event `0/3 nodes are available: 3 Insufficient cpu`, what is the cause?",
    options: [
      "CoreDNS is down",
      "No node has enough unallocated CPU to satisfy the Pod's CPU request",
      "The container image name has a typo",
      "The Pod's livenessProbe failed"
    ],
    answer: 1,
    explanation: "kube-scheduler cannot find a node whose remaining allocatable CPU meets or exceeds the Pod's spec.containers[].resources.requests.cpu.",
    reference: "Scheduling Troubleshooting"
  },
  {
    id: "KCNA-139",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "What is `keda` or `Cluster Autoscaler` used for when Pods are Pending due to insufficient node capacity?",
    options: [
      "Cluster Autoscaler provisions additional worker nodes in the cloud provider when Pods cannot be scheduled",
      "It deletes Pending Pods automatically",
      "It lowers Pod CPU requests to zero",
      "It restarts kube-apiserver"
    ],
    answer: 0,
    explanation: "Cluster Autoscaler watches for unschedulable Pending Pods and scales up cloud node groups/pools to accommodate them.",
    reference: "Autoscaling - Cluster Autoscaler"
  },
  {
    id: "KCNA-140",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Easy",
    question: "What is `kind` (Kubernetes IN Docker)?",
    options: [
      "A field in every YAML manifest",
      "A tool for running local multi-node Kubernetes clusters using Docker containers as 'nodes'",
      "A CNI plugin",
      "A Kubernetes dashboard theme"
    ],
    answer: 1,
    explanation: "kind runs Kubernetes nodes inside local containers, making it fast for local testing and CI pipelines.",
    reference: "Kubernetes Local Tools"
  },
  {
    id: "KCNA-141",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "What is the purpose of `spec.minReadySeconds` in a Deployment?",
    options: [
      "Minimum time a Pod must be Ready without any container crashing before it is considered available during a rollout",
      "Minimum time before kubelet pulls an image",
      "Minimum time a Pod must run before it can be deleted",
      "Minimum interval between liveness probes"
    ],
    answer: 0,
    explanation: "minReadySeconds tells the Deployment controller to wait that many seconds after a Pod becomes Ready before proceeding with the next rollout step.",
    reference: "Workloads - Deployments"
  },
  {
    id: "KCNA-142",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "What is `runc`?",
    options: [
      "A Kubernetes CLI wrapper",
      "The reference low-level OCI container runtime that spawns and runs containers using Linux kernel namespaces and cgroups",
      "A container image vulnerability scanner",
      "A replacement for etcd"
    ],
    answer: 1,
    explanation: "runc is the standard low-level OCI runtime invoked by higher-level runtimes like containerd and CRI-O.",
    reference: "OCI Runtime"
  },
  {
    id: "KCNA-143",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "Which command outputs the effective YAML of a resource including server-side defaults and status?",
    options: [
      "kubectl get <resource> <name> -o yaml",
      "kubectl cat <resource> <name>",
      "kubectl edit <resource> <name> --print",
      "kubectl view <resource> <name>"
    ],
    answer: 0,
    explanation: "kubectl get <kind> <name> -o yaml retrieves the full live object from the API server in YAML format.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-144",
    domain: "Kubernetes Fundamentals",
    topic: "Probes",
    difficulty: "Medium",
    question: "Which probe field specifies how many consecutive failures must occur before Kubernetes considers the probe failed?",
    options: ["failureThreshold", "retryCount", "maxErrors", "timeoutSeconds"],
    answer: 0,
    explanation: "failureThreshold (default 3) defines how many consecutive failed probes are needed to transition the container to Unhealthy/Unready.",
    reference: "Probe Configuration"
  },
  {
    id: "KCNA-145",
    domain: "Kubernetes Fundamentals",
    topic: "Probes",
    difficulty: "Easy",
    question: "What does `initialDelaySeconds` do in a liveness or readiness probe?",
    options: [
      "Delays Pod scheduling",
      "Waits that many seconds after the container starts before performing the first probe",
      "Sets the timeout for each probe request",
      "Delays container termination"
    ],
    answer: 1,
    explanation: "initialDelaySeconds gives the container time to start up before kubelet begins executing liveness/readiness checks.",
    reference: "Probe Configuration"
  },
  {
    id: "KCNA-146",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Medium",
    question: "When a node runs low on memory or disk, which component decides to evict Pods to reclaim node resources?",
    options: ["kube-scheduler", "kubelet", "kube-proxy", "CoreDNS"],
    answer: 1,
    explanation: "kubelet monitors node-pressure conditions (MemoryPressure, DiskPressure, PIDPressure) and proactively evicts Pods (starting with BestEffort QoS).",
    reference: "Node-pressure Eviction"
  },
  {
    id: "KCNA-147",
    domain: "Kubernetes Fundamentals",
    topic: "Resources & Quotas",
    difficulty: "Medium",
    question: "In what order does kubelet generally evict Pods during node MemoryPressure?",
    options: [
      "Guaranteed first, then Burstable, then BestEffort",
      "BestEffort first, then Burstable exceeding requests, then Guaranteed",
      "Alphabetical order by Pod name",
      "Oldest Pods first regardless of QoS"
    ],
    answer: 1,
    explanation: "BestEffort Pods have the lowest priority and are evicted first, followed by Burstable Pods, and finally Guaranteed Pods only if necessary.",
    reference: "Node-pressure Eviction"
  },
  {
    id: "KCNA-148",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "What happens if a Job has `backoffLimit: 4` and its Pods keep failing?",
    options: [
      "The Job retries forever",
      "The Job controller retries creating Pods up to 4 times before marking the Job as Failed",
      "The Job switches to a CronJob",
      "The Pod is moved to another namespace"
    ],
    answer: 1,
    explanation: "backoffLimit (default 6) specifies the number of retries before considering a Job failed.",
    reference: "Workloads - Jobs"
  },
  {
    id: "KCNA-149",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "Which Kubernetes component is responsible for creating Endpoints/EndpointSlices when a Service matches Pod labels?",
    options: [
      "kube-scheduler",
      "kube-controller-manager (EndpointSlice controller)",
      "kubelet",
      "containerd"
    ],
    answer: 1,
    explanation: "The EndpointSlice (and Endpoints) controller inside kube-controller-manager watches Services and Pods and updates EndpointSlice objects.",
    reference: "Controllers - Endpoints"
  },
  {
    id: "KCNA-150",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Easy",
    question: "What is the shortname for `deployments` in kubectl?",
    options: ["dep", "deploy", "dl", "dp"],
    answer: 1,
    explanation: "deploy is the official shortname for deployments (e.g., kubectl get deploy). Others include po (pods), svc (services), ns (namespaces), no (nodes).",
    reference: "kubectl Shortnames"
  },
  {
    id: "KCNA-151",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Medium",
    question: "What is `containerd`?",
    options: [
      "A Kubernetes dashboard UI",
      "An industry-standard CNCF-graduated container runtime daemon that manages container lifecycle, image transfer, and storage",
      "A YAML templating engine",
      "A service mesh proxy"
    ],
    answer: 1,
    explanation: "containerd is a high-level container runtime implementing Kubernetes CRI and delegating low-level execution to runc.",
    reference: "Container Runtimes"
  },
  {
    id: "KCNA-152",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Medium",
    question: "In Pod Affinity, what does `topologyKey: topology.kubernetes.io/zone` do?",
    options: [
      "Forces the Pod to run in a specific namespace",
      "Schedules the Pod into the same availability zone as another matching Pod",
      "Sets the timezone of the container",
      "Limits network bandwidth per zone"
    ],
    answer: 1,
    explanation: "topologyKey defines the node label key that groups nodes into a topology domain (such as hostname, zone, or region).",
    reference: "Scheduling - Pod Affinity"
  },
  {
    id: "KCNA-153",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "Which command deletes all resources defined in a file `app.yaml`?",
    options: [
      "kubectl remove -f app.yaml",
      "kubectl delete -f app.yaml",
      "kubectl destroy -f app.yaml",
      "kubectl purge -f app.yaml"
    ],
    answer: 1,
    explanation: "kubectl delete -f <file> deletes all Kubernetes objects defined in that manifest.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-154",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Hard",
    question: "What is a Container Image Digest (e.g., `nginx@sha256:...`)?",
    options: [
      "A compressed log file inside the image",
      "A cryptographic SHA-256 hash of the image manifest guaranteeing exact, immutable image content",
      "A summary of the Dockerfile comments",
      "The container's hostname"
    ],
    answer: 1,
    explanation: "Unlike mutable tags (:1.25), an image digest is content-addressable and immutable, ensuring the exact same bytes are pulled every time.",
    reference: "Container Images"
  },
  {
    id: "KCNA-155",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "How does `kubelet` know which Pods it should run on its node?",
    options: [
      "It queries etcd directly",
      "It watches kube-apiserver for Pods whose spec.nodeName matches its own node name (plus local static Pod manifests)",
      "kube-proxy pushes Pod manifests to it",
      "kube-scheduler SSHs into the node"
    ],
    answer: 1,
    explanation: "kubelet watches kube-apiserver for Pods bound to its nodeName and also checks its local staticPodPath.",
    reference: "Node Architecture"
  },
  {
    id: "KCNA-156",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Can a Deployment manage a StatefulSet?",
    options: [
      "Yes, Deployments wrap StatefulSets",
      "No, Deployments manage ReplicaSets; StatefulSets are a separate top-level workload resource",
      "Only in kube-system",
      "Only when using Helm"
    ],
    answer: 1,
    explanation: "Deployments manage ReplicaSets for stateless workloads, while StatefulSets directly manage their own stateful Pods.",
    reference: "Workloads"
  },
  {
    id: "KCNA-157",
    domain: "Kubernetes Fundamentals",
    topic: "kubectl & API",
    difficulty: "Medium",
    question: "What does `kubectl auth can-i create deployments --namespace prod` check?",
    options: [
      "Whether the cluster has enough CPU for a Deployment",
      "Whether the current user (or impersonated user) has RBAC permission to create Deployments in the prod namespace",
      "Whether the Deployment YAML syntax is valid",
      "Whether the prod namespace exists"
    ],
    answer: 1,
    explanation: "kubectl auth can-i queries the SelfSubjectAccessReview API to verify RBAC permissions.",
    reference: "kubectl Auth"
  },
  {
    id: "KCNA-158",
    domain: "Kubernetes Fundamentals",
    topic: "Containerization",
    difficulty: "Easy",
    question: "What is the purpose of a `.dockerignore` file during a container image build?",
    options: [
      "To exclude specified files/directories (like .git or node_modules) from the build context sent to the builder",
      "To ignore vulnerabilities during scanning",
      "To prevent containers from starting",
      "To disable Docker networking"
    ],
    answer: 0,
    explanation: ".dockerignore reduces build context size, speeds up builds, and prevents sensitive local files from leaking into image layers.",
    reference: "Container Builds"
  },
  {
    id: "KCNA-159",
    domain: "Kubernetes Fundamentals",
    topic: "Scheduling",
    difficulty: "Easy",
    question: "If a cluster has 3 worker nodes and no taints/selectors, where does kube-scheduler place replicas of a Deployment by default?",
    options: [
      "All on the first node",
      "Spread across nodes based on scoring plugins (such as ImageLocality and BalancedAllocation)",
      "Only on the control plane node",
      "Randomly without checking resources"
    ],
    answer: 1,
    explanation: "kube-scheduler scores nodes to balance resource utilization and spread Pods across nodes/zones.",
    reference: "Scheduling"
  },
  {
    id: "KCNA-160",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "What is the `kubeadm` command used to add a new worker node to an existing cluster?",
    options: [
      "kubeadm init",
      "kubeadm join <control-plane-endpoint> --token <token> --discovery-token-ca-cert-hash <hash>",
      "kubeadm attach",
      "kubectl join node"
    ],
    answer: 1,
    explanation: "kubeadm join bootstraps a worker node and securely registers it with the control plane using a bootstrap token and CA hash.",
    reference: "Cluster Administration - kubeadm"
  }
);
