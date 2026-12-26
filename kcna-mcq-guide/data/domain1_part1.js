window.KCNA_QUESTIONS.push(
  {
    id: "KCNA-001",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Easy",
    question: "Which Kubernetes control plane component serves as the central front-end for the cluster, validating and configuring data for API objects?",
    options: ["kube-scheduler", "kube-apiserver", "kube-controller-manager", "etcd"],
    answer: 1,
    explanation: "kube-apiserver exposes the Kubernetes HTTP/REST API and is the only component that communicates directly with etcd.",
    reference: "Kubernetes Components - Control Plane"
  },
  {
    id: "KCNA-002",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Easy",
    question: "Which component is a consistent and highly-available key-value store used as Kubernetes' backing store for all cluster data?",
    options: ["CoreDNS", "kube-proxy", "etcd", "containerd"],
    answer: 2,
    explanation: "etcd is a distributed, consistent key-value store (based on Raft) that stores all Kubernetes cluster state and configuration.",
    reference: "Kubernetes Components - etcd"
  },
  {
    id: "KCNA-003",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Easy",
    question: "What is the primary responsibility of kube-scheduler?",
    options: [
      "To store cluster secrets and ConfigMaps",
      "To watch for newly created Pods with no assigned node and select a node for them to run on",
      "To maintain iptables/IPVS network rules on worker nodes",
      "To pull container images from external registries"
    ],
    answer: 1,
    explanation: "kube-scheduler filters and scores available nodes to assign unscheduled Pods to the most suitable node based on resource requests, taints, and affinity.",
    reference: "Kubernetes Components - kube-scheduler"
  },
  {
    id: "KCNA-004",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "Which component runs controller processes such as the Node Controller, Job Controller, and EndpointSlice Controller?",
    options: ["kubelet", "kube-controller-manager", "cloud-controller-manager", "kube-apiserver"],
    answer: 1,
    explanation: "kube-controller-manager packages core Kubernetes control loops into a single binary that watches cluster state and moves current state toward desired state.",
    reference: "Kubernetes Components - kube-controller-manager"
  },
  {
    id: "KCNA-005",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "What is the role of the cloud-controller-manager in a Kubernetes cluster?",
    options: [
      "It schedules Pods onto GPU nodes",
      "It embeds cloud-specific control logic, linking the cluster to a cloud provider's API",
      "It replaces etcd when running in AWS or GCP",
      "It manages local container storage volumes"
    ],
    answer: 1,
    explanation: "cloud-controller-manager decouples cloud-provider-specific code (load balancers, node routes, cloud node lifecycle) from core Kubernetes.",
    reference: "Kubernetes Components - cloud-controller-manager"
  },
  {
    id: "KCNA-006",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Easy",
    question: "Which agent runs on every node in the cluster and ensures that containers are running in a Pod?",
    options: ["kube-proxy", "kubelet", "kube-scheduler", "CoreDNS"],
    answer: 1,
    explanation: "The kubelet is the primary node agent; it takes PodSpecs and ensures the described containers are running and healthy via the CRI.",
    reference: "Kubernetes Components - kubelet"
  },
  {
    id: "KCNA-007",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Easy",
    question: "Which component runs on each node to maintain network rules that allow network communication to Pods from inside or outside the cluster?",
    options: ["kubelet", "kube-proxy", "etcd", "kube-scheduler"],
    answer: 1,
    explanation: "kube-proxy implements part of the Kubernetes Service concept by maintaining packet forwarding rules (iptables, IPVS, or nftables) on nodes.",
    reference: "Kubernetes Components - kube-proxy"
  },
  {
    id: "KCNA-008",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "Which consensus algorithm does etcd use to maintain consistency across control plane replicas?",
    options: ["Paxos", "Raft", "Byzantine Fault Tolerance", "Gossip"],
    answer: 1,
    explanation: "etcd uses the Raft consensus algorithm to elect a leader and replicate log entries consistently across cluster members.",
    reference: "etcd Architecture"
  },
  {
    id: "KCNA-009",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Hard",
    question: "Why is an odd number of etcd members (e.g., 3 or 5) recommended for high-availability clusters?",
    options: [
      "Even numbers of etcd nodes cannot encrypt traffic",
      "Odd numbers maximize fault tolerance per node because quorum requires (n/2) + 1 members",
      "kube-apiserver only supports odd-numbered ports",
      "Raft requires at least 4 nodes to elect a leader"
    ],
    answer: 1,
    explanation: "Quorum is floor(n/2)+1. A 3-node cluster tolerates 1 failure (quorum 2), while a 4-node cluster also only tolerates 1 failure (quorum 3).",
    reference: "etcd High Availability"
  },
  {
    id: "KCNA-010",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "In Kubernetes, which components communicate directly with etcd?",
    options: [
      "Only kube-apiserver",
      "kube-apiserver and kube-scheduler",
      "All control plane components and kubelet",
      "kube-controller-manager and kubelet"
    ],
    answer: 0,
    explanation: "By design, kube-apiserver is the sole component that reads from and writes to etcd; all other components interact via the API server.",
    reference: "Kubernetes Architecture"
  },
  {
    id: "KCNA-011",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Easy",
    question: "What is the smallest deployable unit of computing that you can create and manage in Kubernetes?",
    options: ["Container", "Pod", "Node", "Deployment"],
    answer: 1,
    explanation: "A Pod is the smallest deployable unit in Kubernetes, encapsulating one or more tightly coupled containers that share network and storage.",
    reference: "Workloads - Pods"
  },
  {
    id: "KCNA-012",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Easy",
    question: "What resources do containers within the same Pod share by default?",
    options: [
      "Separate IP addresses and separate localhost interfaces",
      "The same network namespace (IP address and port space) and optionally shared volumes",
      "Only CPU limits, never memory or network",
      "Separate hostnames and separate Linux IPC namespaces"
    ],
    answer: 1,
    explanation: "Containers in a Pod share a single network namespace (same IP, communicate via localhost) and can mount shared Volumes.",
    reference: "Pod Networking & Storage"
  },
  {
    id: "KCNA-013",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "Which Pod phase indicates that at least one container is still running or is in the process of starting or restarting?",
    options: ["Pending", "Running", "Succeeded", "Active"],
    answer: 1,
    explanation: "The Running phase means the Pod has been bound to a node, and all containers have been created, with at least one running or restarting.",
    reference: "Pod Lifecycle - Pod Phase"
  },
  {
    id: "KCNA-014",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "What does a Pod phase of 'Pending' signify?",
    options: [
      "All containers terminated with exit code 0",
      "The Pod has been accepted by Kubernetes, but one or more containers have not been set up and made ready to run",
      "The Pod was evicted due to node disk pressure",
      "The Pod is currently serving traffic"
    ],
    answer: 1,
    explanation: "Pending includes time spent waiting to be scheduled as well as time spent downloading container images over the network.",
    reference: "Pod Lifecycle - Pod Phase"
  },
  {
    id: "KCNA-015",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Easy",
    question: "Which restartPolicy values are valid for a Kubernetes Pod?",
    options: [
      "Always, OnFailure, Never",
      "Always, Manual, Disabled",
      "OnError, Always, Retry",
      "Automatic, Never, Once"
    ],
    answer: 0,
    explanation: "A Pod's spec.restartPolicy defaults to Always and supports Always, OnFailure, and Never.",
    reference: "Pod Lifecycle - Restart Policy"
  },
  {
    id: "KCNA-016",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "What is an Init Container in a Kubernetes Pod?",
    options: [
      "A container that runs in parallel with the main application to collect logs",
      "A specialized container that runs to completion before any app containers in the Pod start",
      "A privileged container that installs the container runtime on the node",
      "A container that only runs when the main container crashes"
    ],
    answer: 1,
    explanation: "Init containers run sequentially to completion before app containers start, useful for setup scripts or waiting for dependencies.",
    reference: "Workloads - Init Containers"
  },
  {
    id: "KCNA-017",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "If a Pod has two Init Containers, how are they executed?",
    options: [
      "Both run concurrently in parallel",
      "They run sequentially in order; the first must succeed before the second starts",
      "Only the second one runs unless the first is marked required",
      "They run after the main container becomes Ready"
    ],
    answer: 1,
    explanation: "Each init container must complete successfully before the next one starts, and all must succeed before app containers start.",
    reference: "Workloads - Init Containers"
  },
  {
    id: "KCNA-018",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Hard",
    question: "What is a Static Pod in Kubernetes?",
    options: [
      "A Pod whose IP address never changes",
      "A Pod managed directly by the kubelet daemon on a specific node without the API server observing it directly",
      "A Pod created inside the kube-public namespace",
      "A Pod with a read-only root filesystem"
    ],
    answer: 1,
    explanation: "Static Pods are defined as manifest files in a local directory watched by kubelet (commonly used for control plane components in kubeadm).",
    reference: "Workloads - Static Pods"
  },
  {
    id: "KCNA-019",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Which Kubernetes workload resource ensures that a specified number of Pod replicas are running at any given time?",
    options: ["ConfigMap", "ReplicaSet", "Job", "Endpoints"],
    answer: 1,
    explanation: "A ReplicaSet maintains a stable set of replica Pods running at any given time, replacing Pods that fail or are deleted.",
    reference: "Workloads - ReplicaSet"
  },
  {
    id: "KCNA-020",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Why is it generally recommended to create a Deployment rather than a standalone ReplicaSet?",
    options: [
      "ReplicaSets cannot scale Pods horizontally",
      "Deployments provide declarative updates, rolling updates, and rollback capabilities over ReplicaSets",
      "ReplicaSets only run on control plane nodes",
      "Deployments do not require container images"
    ],
    answer: 1,
    explanation: "A Deployment is a higher-level concept that manages ReplicaSets and provides declarative updates, rollouts, and rollbacks.",
    reference: "Workloads - Deployments"
  },
  {
    id: "KCNA-021",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Which workload controller ensures that all (or some) nodes run a copy of a specific Pod?",
    options: ["Deployment", "StatefulSet", "DaemonSet", "CronJob"],
    answer: 2,
    explanation: "A DaemonSet ensures a copy of a Pod runs on every eligible node, ideal for log collectors, monitoring agents, or CNI plugins.",
    reference: "Workloads - DaemonSet"
  },
  {
    id: "KCNA-022",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Which workload object is best suited for stateful applications that require stable network identifiers and persistent storage per replica?",
    options: ["ReplicaSet", "StatefulSet", "DaemonSet", "Job"],
    answer: 1,
    explanation: "StatefulSets provide sticky identities (e.g., web-0, web-1), ordered deployment/scaling, and dedicated PersistentVolumeClaims per Pod.",
    reference: "Workloads - StatefulSet"
  },
  {
    id: "KCNA-023",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Which Kubernetes resource creates one or more Pods and ensures that a specified number of them successfully terminate?",
    options: ["Deployment", "Job", "DaemonSet", "ReplicaSet"],
    answer: 1,
    explanation: "A Job tracks successful completion of Pods for batch or one-off tasks until the desired number of completions is reached.",
    reference: "Workloads - Jobs"
  },
  {
    id: "KCNA-024",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Which resource creates Jobs on a repeating schedule using standard cron syntax?",
    options: ["ScheduledSet", "CronJob", "TimerPod", "BatchController"],
    answer: 1,
    explanation: "A CronJob creates Job objects on a time-based schedule (e.g., '0 * * * *' for hourly backups).",
    reference: "Workloads - CronJob"
  },
  {
    id: "KCNA-025",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "What happens to a Pod managed by a StatefulSet named 'db' with 3 replicas?",
    options: [
      "Pods receive random hash suffixes like db-7f9b6c-x2k9p",
      "Pods receive predictable ordinal names: db-0, db-1, and db-2",
      "All 3 Pods share the exact same PersistentVolumeClaim by default",
      "All 3 Pods are forced onto the same node"
    ],
    answer: 1,
    explanation: "StatefulSet Pods are named <statefulset-name>-<ordinal> starting from 0, and are created sequentially from 0 to N-1.",
    reference: "Workloads - StatefulSet"
  },
  {
    id: "KCNA-026",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "Which service type is typically paired with a StatefulSet to provide stable DNS entries for individual Pods?",
    options: ["NodePort Service", "Headless Service (clusterIP: None)", "ExternalName Service", "LoadBalancer Service"],
    answer: 1,
    explanation: "A Headless Service (spec.clusterIP: None) allows direct DNS resolution to each Pod's IP (e.g., db-0.db-svc.default.svc.cluster.local).",
    reference: "Workloads - StatefulSet"
  },
  {
    id: "KCNA-027",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "In a Deployment, what is the default update strategy?",
    options: ["Recreate", "RollingUpdate", "BlueGreen", "Canary"],
    answer: 1,
    explanation: "RollingUpdate is the default Deployment strategy, incrementally replacing old Pods with new ones to minimize downtime.",
    reference: "Workloads - Deployments"
  },
  {
    id: "KCNA-028",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "What does the 'Recreate' strategy in a Deployment do during an update?",
    options: [
      "Creates all new Pods before terminating any old Pods",
      "Terminates all existing Pods before creating new ones",
      "Updates one Pod per minute",
      "Clones the Deployment into a new Namespace"
    ],
    answer: 1,
    explanation: "The Recreate strategy kills all existing Pods first and then creates new ones, causing brief downtime when old and new versions cannot coexist.",
    reference: "Workloads - Deployments"
  },
  {
    id: "KCNA-029",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Hard",
    question: "In a RollingUpdate Deployment, which two fields control how many Pods can be unavailable and how many extra Pods can be created during rollout?",
    options: [
      "minReady and maxReplicas",
      "maxUnavailable and maxSurge",
      "minAvailable and maxBurst",
      "gracePeriod and burstLimit"
    ],
    answer: 1,
    explanation: "maxUnavailable sets the maximum number of Pods that can be unavailable during an update; maxSurge sets the max Pods above desired replicas.",
    reference: "Workloads - Deployments"
  },
  {
    id: "KCNA-030",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "Which command rolls back a Deployment named 'web' to its previous revision?",
    options: [
      "kubectl revert deployment/web",
      "kubectl rollout undo deployment/web",
      "kubectl deployment rollback web",
      "kubectl apply --rollback deployment/web"
    ],
    answer: 1,
    explanation: "kubectl rollout undo deployment/<name> reverts a Deployment to the previous revision stored in its ReplicaSet history.",
    reference: "kubectl - Rollout"
  },
  {
    id: "KCNA-031",
    domain: "Kubernetes Fundamentals",
    topic: "Namespaces",
    difficulty: "Easy",
    question: "What is the primary purpose of Namespaces in Kubernetes?",
    options: [
      "To physically isolate network cables between worker nodes",
      "To provide a mechanism for isolating groups of resources within a single cluster",
      "To encrypt etcd data at rest",
      "To assign public IP addresses to containers"
    ],
    answer: 1,
    explanation: "Namespaces create virtual clusters backed by the same physical cluster, providing scope for names, RBAC, and resource quotas.",
    reference: "Concepts - Namespaces"
  },
  {
    id: "KCNA-032",
    domain: "Kubernetes Fundamentals",
    topic: "Namespaces",
    difficulty: "Easy",
    question: "Which default Kubernetes namespace is intended for cluster system objects created by Kubernetes itself?",
    options: ["default", "kube-system", "kube-public", "kube-node-lease"],
    answer: 1,
    explanation: "kube-system holds control plane and system components like CoreDNS, kube-proxy, and metrics-server.",
    reference: "Concepts - Namespaces"
  },
  {
    id: "KCNA-033",
    domain: "Kubernetes Fundamentals",
    topic: "Namespaces",
    difficulty: "Medium",
    question: "Which of the following Kubernetes resources is cluster-scoped (NOT namespaced)?",
    options: ["Pod", "Deployment", "PersistentVolume", "Service"],
    answer: 2,
    explanation: "Nodes, PersistentVolumes, Namespaces, ClusterRoles, and StorageClasses are cluster-scoped; Pods, Deployments, Services, and PVCs are namespaced.",
    reference: "Concepts - Namespaces"
  },
  {
    id: "KCNA-034",
    domain: "Kubernetes Fundamentals",
    topic: "Namespaces",
    difficulty: "Medium",
    question: "What is the purpose of the 'kube-node-lease' namespace?",
    options: [
      "It stores TLS certificates for ingress controllers",
      "It holds Lease objects associated with each node so kubelet can send heartbeats efficiently",
      "It stores public ConfigMaps readable by unauthenticated users",
      "It holds evicted Pods for 24 hours"
    ],
    answer: 1,
    explanation: "kube-node-lease contains lightweight Lease objects updated by each kubelet to report node health without sending full Node status objects.",
    reference: "Concepts - Namespaces"
  },
  {
    id: "KCNA-035",
    domain: "Kubernetes Fundamentals",
    topic: "Labels & Selectors",
    difficulty: "Easy",
    question: "How do Kubernetes Labels differ from Annotations?",
    options: [
      "Labels are used to select and group objects; Annotations store non-identifying metadata",
      "Annotations are used by Services to route traffic; Labels are only for billing",
      "Labels can hold up to 1MB of arbitrary binary data",
      "Annotations must be unique across the entire cluster"
    ],
    answer: 0,
    explanation: "Labels are key-value pairs used for identifying and selecting resources via label selectors; annotations store non-identifying metadata for tools/humans.",
    reference: "Concepts - Labels and Annotations"
  },
  {
    id: "KCNA-036",
    domain: "Kubernetes Fundamentals",
    topic: "Labels & Selectors",
    difficulty: "Medium",
    question: "Which type of label selector supports operators like 'in', 'notin', and 'exists'?",
    options: [
      "Equality-based selector",
      "Set-based selector",
      "Regex-based selector",
      "Field selector"
    ],
    answer: 1,
    explanation: "Set-based selectors (e.g., environment in (production, qa)) allow filtering keys according to a set of values, unlike equality-based (=, !=) selectors.",
    reference: "Concepts - Labels and Selectors"
  },
  {
    id: "KCNA-037",
    domain: "Kubernetes Fundamentals",
    topic: "Labels & Selectors",
    difficulty: "Medium",
    question: "What is a Field Selector in Kubernetes?",
    options: [
      "A selector that filters objects based on the value of one or more resource fields (like status.phase=Running)",
      "A selector used only in CSS stylesheets for the Kubernetes Dashboard",
      "A selector that matches container environment variables",
      "A synonym for a NodePort"
    ],
    answer: 0,
    explanation: "Field selectors let you select Kubernetes resources based on resource fields, e.g., kubectl get pods --field-selector status.phase=Running.",
    reference: "Concepts - Field Selectors"
  },
  {
    id: "KCNA-038",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Easy",
    question: "Which control loop pattern does Kubernetes use to reconcile actual cluster state with desired state?",
    options: [
      "Request-Reply RPC",
      "Declarative Reconciliation (Control Loop)",
      "Imperative Batch Scripting",
      "Two-Phase Commit"
    ],
    answer: 1,
    explanation: "Kubernetes controllers continuously observe actual state, compare it to the desired state in etcd, and take action to converge them.",
    reference: "Concepts - Controllers"
  },
  {
    id: "KCNA-039",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "What happens if a container inside a Pod exits with a non-zero exit code and the Pod's restartPolicy is 'Always'?",
    options: [
      "The entire Pod is deleted and never recreated",
      "The kubelet restarts the container on the same node with an exponential backoff delay",
      "kube-scheduler moves the Pod to a different node",
      "The Pod enters the Succeeded phase"
    ],
    answer: 1,
    explanation: "kubelet restarts failed containers in-place on the same node with an exponential backoff (10s, 20s, 40s, capped at 5m).",
    reference: "Pod Lifecycle"
  },
  {
    id: "KCNA-040",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "What is the key difference between a ReplicaSet and a ReplicationController?",
    options: [
      "ReplicaSet supports set-based label selectors, whereas ReplicationController only supports equality-based selectors",
      "ReplicationController supports rolling updates natively",
      "ReplicaSet is deprecated and replaced by ReplicationController",
      "ReplicationController can only manage StatefulSets"
    ],
    answer: 0,
    explanation: "ReplicaSet is the modern successor to ReplicationController and adds support for set-based label selectors (matchExpressions).",
    reference: "Workloads - ReplicaSet"
  },
  {
    id: "KCNA-041",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Easy",
    question: "What does CRI stand for in Kubernetes?",
    options: [
      "Cluster Resource Interface",
      "Container Runtime Interface",
      "Control Plane Routing Interface",
      "Container Registry Index"
    ],
    answer: 1,
    explanation: "Container Runtime Interface (CRI) is a gRPC plugin interface enabling kubelet to use different OCI-compliant container runtimes like containerd or CRI-O.",
    reference: "Node Components - Container Runtime"
  },
  {
    id: "KCNA-042",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Medium",
    question: "Which two container runtimes are most commonly used with Kubernetes via CRI today?",
    options: [
      "containerd and CRI-O",
      "runc and VirtualBox",
      "rkt and LXC",
      "dockershim and Vagrant"
    ],
    answer: 0,
    explanation: "containerd and CRI-O are CNCF-graduated, CRI-compliant container runtimes widely used in modern Kubernetes clusters (dockershim was removed in v1.24).",
    reference: "Container Runtimes"
  },
  {
    id: "KCNA-043",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "Which pattern describes placing a helper container in the same Pod as the main application container (e.g., for log shipping or mTLS proxying)?",
    options: ["Ambassador/Sidecar pattern", "Daemon pattern", "Singleton pattern", "Blue-Green pattern"],
    answer: 0,
    explanation: "The Sidecar (and related Adapter/Ambassador) multi-container Pod pattern extends or enhances the main container by sharing its network/storage.",
    reference: "Multi-Container Pods"
  },
  {
    id: "KCNA-044",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "In Kubernetes v1.28+, how can a Sidecar container be natively configured so it starts before app containers and stays running alongside them?",
    options: [
      "By setting restartPolicy: Always on an initContainer",
      "By setting kind: Sidecar",
      "By adding a sidecar: true label to the Pod",
      "By running it as a CronJob"
    ],
    answer: 0,
    explanation: "Native sidecar containers are defined in initContainers with restartPolicy: Always, ensuring they start first and remain running during the Pod's life.",
    reference: "Workloads - Sidecar Containers"
  },
  {
    id: "KCNA-045",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "What is the purpose of the kube-apiserver admission control phase?",
    options: [
      "To authenticate user passwords against LDAP",
      "To intercept requests after authentication and authorization to validate or mutate objects before persistence in etcd",
      "To schedule Pods onto worker nodes",
      "To assign ClusterIPs to Services"
    ],
    answer: 1,
    explanation: "Admission controllers (e.g., LimitRanger, PodSecurity, MutatingAdmissionWebhook) run after authn/authz to validate or mutate API requests before etcd write.",
    reference: "API Server - Admission Controllers"
  },
  {
    id: "KCNA-046",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Which field in a Deployment YAML defines the desired number of Pod replicas?",
    options: ["spec.count", "spec.replicas", "metadata.replicas", "status.desired"],
    answer: 1,
    explanation: "spec.replicas specifies how many Pod instances the Deployment's ReplicaSet should maintain.",
    reference: "Deployment API"
  },
  {
    id: "KCNA-047",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "If you manually delete a Pod that is managed by a Deployment with replicas: 3, what happens?",
    options: [
      "The Deployment scales down to 2 replicas",
      "The ReplicaSet detects fewer than 3 Pods and immediately creates a replacement Pod",
      "The cluster enters a degraded state until manual intervention",
      "The Pod is moved to the kube-system namespace"
    ],
    answer: 1,
    explanation: "The ReplicaSet controller continuously reconciles actual Pod count with spec.replicas and spins up a new Pod to maintain 3.",
    reference: "Workloads - ReplicaSet"
  },
  {
    id: "KCNA-048",
    domain: "Kubernetes Fundamentals",
    topic: "Namespaces",
    difficulty: "Medium",
    question: "What happens when you delete a Namespace in Kubernetes?",
    options: [
      "Only the Namespace object is removed; Pods continue running in default",
      "All namespaced resources inside that Namespace are also deleted",
      "Cluster-scoped PersistentVolumes are automatically formatted",
      "Kubernetes refuses to delete non-empty Namespaces unless --all is passed"
    ],
    answer: 1,
    explanation: "Deleting a Namespace cascades and deletes all namespaced objects (Pods, Services, Secrets, ConfigMaps) contained within it.",
    reference: "Concepts - Namespaces"
  },
  {
    id: "KCNA-049",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Easy",
    question: "Which protocol and data format are primarily used by the Kubernetes API server?",
    options: [
      "FTP with XML",
      "HTTP/REST (and gRPC for watch/exec) with JSON or Protobuf",
      "SOAP over SMTP",
      "Raw TCP sockets with CSV"
    ],
    answer: 1,
    explanation: "kube-apiserver exposes a RESTful HTTP API using JSON (and Protobuf internally) over TLS.",
    reference: "Kubernetes API"
  },
  {
    id: "KCNA-050",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Easy",
    question: "What is the 'pause' (sandbox) container in a Kubernetes Pod?",
    options: [
      "A container that pauses CPU execution during backups",
      "A minimal container that holds the shared network namespace for all other containers in the Pod",
      "A container used only for debugging crashed nodes",
      "A container that limits memory usage"
    ],
    answer: 1,
    explanation: "The pause container serves as the parent container holding the Pod's network namespace so app containers can restart without losing the Pod IP.",
    reference: "Pod Internals"
  },
  {
    id: "KCNA-051",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "In a Job specification, what does `completions: 5` and `parallelism: 2` mean?",
    options: [
      "Run 5 Pods simultaneously and retry each 2 times",
      "Run up to 2 Pods at a time until a total of 5 Pods complete successfully",
      "Run 2 Jobs every 5 minutes",
      "Keep 5 Pods running permanently with 2 backups"
    ],
    answer: 1,
    explanation: "completions defines total successful Pods required (5), while parallelism caps how many Pods can run concurrently (2).",
    reference: "Workloads - Jobs"
  },
  {
    id: "KCNA-052",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "In a CronJob, what does `concurrencyPolicy: Forbid` do?",
    options: [
      "Prevents the CronJob from running on worker nodes",
      "Skips the next scheduled Job run if the previous Job run has not finished yet",
      "Terminates the currently running Job to start the new one",
      "Allows unlimited parallel Job runs"
    ],
    answer: 1,
    explanation: "Forbid prevents overlapping runs by skipping new Job creation if the previous run is still active (Replace cancels the old one; Allow permits overlap).",
    reference: "Workloads - CronJob"
  },
  {
    id: "KCNA-053",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Hard",
    question: "How can you limit the number of old ReplicaSets retained by a Deployment for rollbacks?",
    options: [
      "spec.maxHistory",
      "spec.revisionHistoryLimit",
      "spec.oldReplicaSets",
      "metadata.historyCount"
    ],
    answer: 1,
    explanation: "spec.revisionHistoryLimit (default 10) specifies how many old ReplicaSets to retain in Deployment history.",
    reference: "Workloads - Deployments"
  },
  {
    id: "KCNA-054",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "Which component watches the API server for new PersistentVolumeClaims and binds them to matching PersistentVolumes?",
    options: ["kube-scheduler", "kube-controller-manager (PV controller)", "kube-proxy", "CoreDNS"],
    answer: 1,
    explanation: "The PersistentVolume controller inside kube-controller-manager handles PV/PVC binding and lifecycle.",
    reference: "Controllers - Storage"
  },
  {
    id: "KCNA-055",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Medium",
    question: "When a worker node loses network connectivity to the control plane for longer than the node-monitor-grace-period, what status does its Condition report?",
    options: ["Ready: True", "Ready: Unknown", "Ready: Terminated", "Ready: Evicted"],
    answer: 1,
    explanation: "If kubelet stops posting heartbeats, the Node Controller marks the Node's Ready condition as Unknown.",
    reference: "Node Status"
  },
  {
    id: "KCNA-056",
    domain: "Kubernetes Fundamentals",
    topic: "Labels & Selectors",
    difficulty: "Easy",
    question: "Which flag in kubectl allows you to filter resources by labels?",
    options: ["-l or --selector", "-n or --namespace", "-o or --output", "-f or --filename"],
    answer: 0,
    explanation: "kubectl get pods -l app=nginx filters Pods matching the label app=nginx.",
    reference: "kubectl Commands"
  },
  {
    id: "KCNA-057",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "What is the terminationGracePeriodSeconds default value for a Pod in Kubernetes?",
    options: ["5 seconds", "15 seconds", "30 seconds", "60 seconds"],
    answer: 2,
    explanation: "By default, Kubernetes gives a Pod 30 seconds after sending SIGTERM before forcefully killing containers with SIGKILL.",
    reference: "Pod Termination"
  },
  {
    id: "KCNA-058",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "Which signal does Kubernetes send to a container's main process (PID 1) first when terminating a Pod?",
    options: ["SIGKILL", "SIGTERM", "SIGHUP", "SIGINT"],
    answer: 1,
    explanation: "Kubernetes sends SIGTERM (after any preStop hook) to allow graceful shutdown before falling back to SIGKILL after terminationGracePeriodSeconds.",
    reference: "Pod Lifecycle - Termination"
  },
  {
    id: "KCNA-059",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "How do you pause a Deployment rollout so you can make multiple changes before triggering a single new rollout?",
    options: [
      "kubectl rollout pause deployment/<name>",
      "kubectl scale deployment/<name> --replicas=0",
      "kubectl cordon deployment/<name>",
      "kubectl stop deployment/<name>"
    ],
    answer: 0,
    explanation: "kubectl rollout pause pauses rollout progression, allowing multiple edits, after which kubectl rollout resume triggers a single rollout.",
    reference: "Workloads - Deployments"
  },
  {
    id: "KCNA-060",
    domain: "Kubernetes Fundamentals",
    topic: "Namespaces",
    difficulty: "Easy",
    question: "If you do not specify a namespace in a kubectl command or manifest, which namespace is used by default?",
    options: ["kube-system", "default", "kube-public", "root"],
    answer: 1,
    explanation: "Unless overridden by the current kubeconfig context or -n/--namespace flag, kubectl targets the 'default' namespace.",
    reference: "Concepts - Namespaces"
  },
  {
    id: "KCNA-061",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "What is the purpose of the 'kube-public' namespace?",
    options: [
      "It exposes all Pods inside it to the public internet automatically",
      "It is readable by all users (including unauthenticated users) for public cluster information",
      "It hosts public container registries",
      "It stores public SSH keys for all worker nodes"
    ],
    answer: 1,
    explanation: "kube-public is readable by everyone by convention and is mostly reserved for cluster-wide public info (e.g., cluster-info ConfigMap).",
    reference: "Concepts - Namespaces"
  },
  {
    id: "KCNA-062",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Hard",
    question: "What happens to PersistentVolumeClaims created by a StatefulSet's volumeClaimTemplates when the StatefulSet is scaled down or deleted?",
    options: [
      "They are immediately deleted to save cost",
      "They are retained by default to protect stateful data",
      "They are converted into emptyDir volumes",
      "They are moved to the kube-system namespace"
    ],
    answer: 1,
    explanation: "By default, scaling down or deleting a StatefulSet does NOT delete its PVCs, preventing accidental data loss.",
    reference: "Workloads - StatefulSet"
  },
  {
    id: "KCNA-063",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Easy",
    question: "Which command marks a node as unschedulable so new Pods will not be placed on it, without evicting existing Pods?",
    options: ["kubectl drain", "kubectl cordon", "kubectl taint", "kubectl delete node"],
    answer: 1,
    explanation: "kubectl cordon marks a node SchedulingDisabled. kubectl drain cordons AND evicts existing Pods gracefully.",
    reference: "Cluster Administration - Node Maintenance"
  },
  {
    id: "KCNA-064",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Easy",
    question: "Which command safely evicts all Pods (except DaemonSet/mirror Pods) from a node before maintenance?",
    options: ["kubectl cordon <node>", "kubectl drain <node>", "kubectl uncordon <node>", "kubectl taint <node>"],
    answer: 1,
    explanation: "kubectl drain marks the node unschedulable and evicts Pods gracefully (respecting PodDisruptionBudgets).",
    reference: "Cluster Administration - Node Maintenance"
  },
  {
    id: "KCNA-065",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Medium",
    question: "After completing maintenance on a drained node, which command makes it schedulable again?",
    options: ["kubectl ready <node>", "kubectl uncordon <node>", "kubectl enable <node>", "kubectl schedule <node>"],
    answer: 1,
    explanation: "kubectl uncordon removes the unschedulable taint/flag from the node so kube-scheduler can place new Pods on it again.",
    reference: "Cluster Administration - Node Maintenance"
  },
  {
    id: "KCNA-066",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "Which tool is the official Kubernetes CLI for bootstrapping a minimum viable Kubernetes cluster?",
    options: ["kubeadm", "kubespray", "helm", "kompose"],
    answer: 0,
    explanation: "kubeadm is the official Kubernetes tool for initializing control planes (kubeadm init) and joining worker nodes (kubeadm join).",
    reference: "Cluster Setup - kubeadm"
  },
  {
    id: "KCNA-067",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Easy",
    question: "What is Minikube primarily used for?",
    options: [
      "Managing multi-region production Kubernetes clusters",
      "Running a local single-node (or small multi-node) Kubernetes cluster on a laptop for learning and development",
      "Scanning container images for CVEs",
      "Replacing kube-proxy in production"
    ],
    answer: 1,
    explanation: "Minikube (along with kind and k3d) is a popular tool for running Kubernetes locally on a workstation.",
    reference: "Learning Tools - Minikube"
  },
  {
    id: "KCNA-068",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "What is a PodDisruptionBudget (PDB)?",
    options: [
      "A billing alert when Pod CPU costs exceed a threshold",
      "A policy that limits the number of Pods of a replicated application that are down simultaneously from voluntary disruptions",
      "A limit on how many Pods can be created per minute",
      "A quota on Pod memory usage"
    ],
    answer: 1,
    explanation: "A PDB protects application availability during voluntary disruptions (like kubectl drain or node upgrades) by specifying minAvailable or maxUnavailable.",
    reference: "Workloads - Disruptions"
  },
  {
    id: "KCNA-069",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "What does a Kubernetes Controller use to watch for changes to resources without polling continuously?",
    options: [
      "The Kubernetes API 'Watch' mechanism (Informers/List-Watch)",
      "ICMP ping packets",
      "CronJobs running every second",
      "Direct SQL queries against etcd"
    ],
    answer: 0,
    explanation: "Controllers use Informers that perform an initial List and then maintain a streaming Watch connection to kube-apiserver.",
    reference: "Kubernetes API - Watch"
  },
  {
    id: "KCNA-070",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Medium",
    question: "Which Pod phase means all containers in the Pod have terminated in success and will not be restarted?",
    options: ["Completed", "Succeeded", "Terminated", "Stopped"],
    answer: 1,
    explanation: "The Succeeded phase indicates all containers exited with code 0 and will not be restarted (typical for finished Job Pods).",
    reference: "Pod Lifecycle - Pod Phase"
  },
  {
    id: "KCNA-071",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "How can you run a DaemonSet Pod only on a subset of nodes (e.g., nodes with SSD storage)?",
    options: [
      "Use nodeSelector or nodeAffinity in the DaemonSet's Pod template",
      "Set spec.replicas to the number of SSD nodes",
      "Delete the DaemonSet Pods on non-SSD nodes manually",
      "DaemonSets always run on every node with no exceptions"
    ],
    answer: 0,
    explanation: "Specifying nodeSelector or affinity in the DaemonSet PodSpec restricts which nodes the DaemonSet controller schedules Pods onto.",
    reference: "Workloads - DaemonSet"
  },
  {
    id: "KCNA-072",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Hard",
    question: "Which component is responsible for garbage-collecting orphaned dependent objects (like ReplicaSets when a Deployment is deleted)?",
    options: [
      "kubelet",
      "kube-controller-manager (Garbage Collector)",
      "kube-scheduler",
      "etcd compactor"
    ],
    answer: 1,
    explanation: "The Garbage Collector controller tracks OwnerReferences and deletes dependent objects when their owner is deleted.",
    reference: "Garbage Collection"
  },
  {
    id: "KCNA-073",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Easy",
    question: "Can a single Pod run multiple containers?",
    options: [
      "No, a Pod is strictly limited to one container",
      "Yes, when containers are tightly coupled and need to share network/storage resources",
      "Only on control plane nodes",
      "Only if the containers use different operating systems"
    ],
    answer: 1,
    explanation: "While one-container-per-Pod is the most common pattern, multi-container Pods are used for tightly coupled helpers like sidecars or init containers.",
    reference: "Workloads - Pods"
  },
  {
    id: "KCNA-074",
    domain: "Kubernetes Fundamentals",
    topic: "Labels & Selectors",
    difficulty: "Medium",
    question: "Which Kubernetes recommended label key represents the name of the application (e.g., mysql, wordpress)?",
    options: [
      "app.kubernetes.io/name",
      "k8s.io/app-title",
      "kubernetes.io/hostname",
      "metadata.app"
    ],
    answer: 0,
    explanation: "Kubernetes recommends standard labels under app.kubernetes.io/* such as app.kubernetes.io/name, instance, version, and component.",
    reference: "Recommended Labels"
  },
  {
    id: "KCNA-075",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Easy",
    question: "In a managed Kubernetes service (like EKS, GKE, or AKS), who typically manages the control plane (kube-apiserver, etcd, kube-scheduler)?",
    options: [
      "The customer's application developers",
      "The cloud provider",
      "The kube-proxy daemon",
      "The CNI plugin"
    ],
    answer: 1,
    explanation: "Managed Kubernetes offerings handle provisioning, scaling, and upgrading the control plane, while users manage workloads (and optionally worker nodes).",
    reference: "Managed Kubernetes"
  },
  {
    id: "KCNA-076",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Easy",
    question: "Which command scales a Deployment named 'api' to 5 replicas?",
    options: [
      "kubectl resize deployment/api --count=5",
      "kubectl scale deployment/api --replicas=5",
      "kubectl replicas deployment/api 5",
      "kubectl set replicas deployment/api=5"
    ],
    answer: 1,
    explanation: "kubectl scale deployment/api --replicas=5 updates spec.replicas on the Deployment.",
    reference: "kubectl - Scale"
  },
  {
    id: "KCNA-077",
    domain: "Kubernetes Fundamentals",
    topic: "Workloads",
    difficulty: "Medium",
    question: "What does `kubectl rollout status deployment/web` do?",
    options: [
      "Deletes failed Pods from the Deployment",
      "Watches and reports the rollout progress until the Deployment completes or fails",
      "Displays CPU and memory metrics for the Deployment",
      "Reverts the Deployment to revision 1"
    ],
    answer: 1,
    explanation: "kubectl rollout status streams the progress of an ongoing Deployment rollout and exits 0 once all replicas are updated and ready.",
    reference: "kubectl - Rollout"
  },
  {
    id: "KCNA-078",
    domain: "Kubernetes Fundamentals",
    topic: "Control Plane",
    difficulty: "Medium",
    question: "What is the purpose of a Finalizer on a Kubernetes resource?",
    options: [
      "To speed up container startup",
      "To prevent a resource from being removed from etcd until controllers perform required cleanup tasks",
      "To mark a Pod as ready for traffic",
      "To set the final CPU limit of a container"
    ],
    answer: 1,
    explanation: "Finalizers are keys in metadata.finalizers that tell Kubernetes to wait before deleting an object until external/internal cleanup (e.g., cloud LB or PV deletion) finishes.",
    reference: "Concepts - Finalizers"
  },
  {
    id: "KCNA-079",
    domain: "Kubernetes Fundamentals",
    topic: "Worker Nodes",
    difficulty: "Medium",
    question: "What is the difference between a Node's 'Capacity' and 'Allocatable' resources?",
    options: [
      "They are always identical",
      "Allocatable is Capacity minus resources reserved for OS daemons, kubelet, and eviction thresholds",
      "Capacity is only for GPU nodes",
      "Allocatable includes swap memory by default"
    ],
    answer: 1,
    explanation: "Allocatable = Node Capacity - (kube-reserved + system-reserved + eviction-hard), representing the actual resources available for Pods.",
    reference: "Node Resource Allocation"
  },
  {
    id: "KCNA-080",
    domain: "Kubernetes Fundamentals",
    topic: "Pods",
    difficulty: "Easy",
    question: "What does a Pod phase of 'Failed' mean?",
    options: [
      "The Pod is still pulling its container image",
      "All containers in the Pod have terminated, and at least one container terminated in failure (non-zero exit code)",
      "The Pod is waiting for a PersistentVolumeClaim",
      "The Pod has been paused by the user"
    ],
    answer: 1,
    explanation: "Failed means all containers have terminated and at least one exited with a non-zero status or was terminated by the system.",
    reference: "Pod Lifecycle - Pod Phase"
  }
);
