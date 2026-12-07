import type { DefaultTheme } from 'vitepress'

export const enSidebar: DefaultTheme.Sidebar = {
  "/product/": [
    {
      text: "Product Overview",
      collapsed: false,
      items: [
        {
          text: "Start Here",
          link: "/product/"
        },
        {
          text: "Technical Overview",
          link: "/product/technical/overview"
        },
        {
          text: "Features & Capabilities",
          link: "/product/technical/features"
        },
        {
          text: "Network Planning",
          link: "/product/technical/network"
        },
        {
          text: "Technical Highlights",
          link: "/product/technical/tech-highlights"
        },
        {
          text: "Security Overview",
          link: "/product/technical/security-overview"
        }
      ]
    },
    {
      text: "Identity and Access Model",
      collapsed: false,
      items: [
        { text: "Tenant, Member, Project, and Role Design Logic", link: "/product/identity-access-model" },
        { text: "Role Comparison", link: "/product/role-comparison" },
      ],
    },
    {
      text: "Compatibility & Limitations",
      collapsed: false,
      items: [
        {
          text: "Supported Accelerators",
          link: "/product/limitations/chips"
        },
        {
          text: "Support Matrix",
          link: "/product/limitations/support-matrix"
        },
        {
          text: "Other Limitations",
          link: "/product/limitations/limitations"
        },
      ]
    },
    {
      text: "Pre-sales Assessment",
      collapsed: false,
      items: [
        {
          text: "Quick Requirement Survey",
          link: "/product/investigation/quick-requirement-investigation"
        },
        {
          text: "Quick Environment Assessment",
          link: "/product/investigation/quick-env-investigation"
        },
      ]
    },
  ],
  "/installation/": [
    {
      text: "Deployment & Configuration",
      collapsed: false,
      items: [
        {
          text: "Overview",
          link: "/installation/agione-deployment-requirements"
        },
        {
          text: "Install AGIOne",
          collapsed: false,
          items: [
            { text: "Install (Recommended)", link: "/installation/clusterd-agione-best-practices" },
            {
              text: "Command-Line Install (Retiring)",
              collapsed: true,
              items: [
                { text: "Pre-install Check", link: "/installation/agione-precheck-environment-check" },
                { text: "Single-Node Install", link: "/installation/agione-quick-install" },
                { text: "Multi-Node Install", link: "/installation/agione-multi-node-install" },
                { text: "Configuration Fields", link: "/installation/agione-install-config-reference" },
              ],
            },
          ],
        },
        {
          text: "Onboard Compute",
          collapsed: false,
          items: [
            { text: "Before You Start", link: "/installation/deployment-requirements-for-managing-compute-nodes" },
            { text: "Install (Recommended)", link: "/installation/quick-install-with-agione-clusterd" },
            { text: "Command-Line Install", link: "/installation/quick-install-for-managing-compute-nodes" },
          ],
        },
        {
          text: "After Deployment",
          collapsed: false,
          items: [
            {
              text: "Operations Edition",
              link: "/installation/post-deployment/operation-edition"
            },
            {
              text: "Enterprise Internal Edition",
              link: "/installation/post-deployment/enterprise-internal-edition"
            },
          ],
        },
        {
          text: "ClusterD",
          collapsed: true,
          items: [
            { text: "What ClusterD Does", link: "/installation/clusterd-overview" },
            { text: "Install, Upgrade, and Uninstall", link: "/installation/clusterd/" },
          ],
        },
      ],
    }
  ],
  "/license/": [
    {
      text: "Purchase & Activation",
      collapsed: false,
      items: [
        { text: "Online Payment Activation", link: "/license/online-payment-activation" },
        { text: "License Activation",link: "/license/activation-code-activation"
        }
      ]
    }
  ],
  "/userguide/": [
    {
      text: "User Guide",
      collapsed: false,
      items: [
        { text: "Scenario Navigator", link: "/userguide/scenarios" },
        {
          text: "Scenario Playbooks",
          collapsed: false,
          items: [
            {
              text: "Register & Login",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/register-login/" },
                { text: "Register, Login, and Recover Password", link: "/userguide/scenarios/register-login/account-access" },
              ],
            },
            {
              text: "Identity Authorization",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/identity-authorization/" },
                { text: "Identity Authorization Workflow", link: "/userguide/scenarios/identity-authorization/authorization-workflow" },
              ],
            },
            {
              text: "Publish Models",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/publish-model/" },
                { text: "Publish Public Models", link: "/userguide/scenarios/publish-model/provider-quick-guide" },
                { text: "Publish Text Models", link: "/userguide/scenarios/publish-model/Text/" },
                { text: "Publish Multimodal Models", link: "/userguide/scenarios/publish-model/Multimodal/" },
                { text: "Publish Embedding Models", link: "/userguide/scenarios/publish-model/Embedding/" },
                { text: "Publish Image Models", link: "/userguide/scenarios/publish-model/Image/" },
                { text: "Publish Speech Models", link: "/userguide/scenarios/publish-model/Speech/" },
                { text: "Publish Video Models", link: "/userguide/scenarios/publish-model/Video/" },
              ],
            },
            {
              text: "Publish Models Preconfiguration",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/publish-model-preconfiguration/" },
                { text: "Model Publishing Preconfiguration", link: "/userguide/scenarios/publish-model-preconfiguration/model-publishing-preconfiguration" },
                { text: "Meta Models", link: "/userguide/scenarios/publish-model-preconfiguration/Meta-models/" },
                { text: "Model Sources", link: "/userguide/scenarios/publish-model-preconfiguration/Model-Source/" },
                { text: "Model Templates", link: "/userguide/scenarios/publish-model-preconfiguration/Model-Templates/" },
              ],
            },
            {
              text: "Publish Aggregation Models",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/publish-aggregation-model/" },
                { text: "Create an Aggregation Model", link: "/userguide/scenarios/publish-aggregation-model/create-aggregation-model" },
              ],
            },
            {
              text: "Model Experience & API Calling",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/model-experience-api-calling/" },
                { text: "User Quick Guide", link: "/userguide/scenarios/model-experience-api-calling/user-quick-guide" },
              ],
            },
            {
              text: "Model Usage & Earnings",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/model-usage-revenue/" },
                { text: "Usage and Revenue Workflow", link: "/userguide/scenarios/model-usage-revenue/usage-revenue-workflow" },
              ],
            },
            {
              text: "Recharge & Billing",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/recharge-billing/" },
                { text: "Recharge and Billing Workflow", link: "/userguide/scenarios/recharge-billing/billing-workflow" },
              ],
            },
            {
              text: "On-Prem Compute Onboarding",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-prem-compute-onboarding/" },
                { text: "Create Regions and Availability Zones", link: "/userguide/scenarios/on-prem-compute-onboarding/regions-zones/" },
                { text: "Accelerator Models", link: "/userguide/scenarios/on-prem-compute-onboarding/accelerator-management/" },
                { text: "Cluster Onboarding", link: "/userguide/scenarios/on-prem-compute-onboarding/cluster-onboarding/" },
                { text: "Metrics and Flavors", link: "/userguide/scenarios/on-prem-compute-onboarding/resource-specifications/" },
              ],
            },
            {
              text: "On-Prem Inference Template Building",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-prem-inference-template/" },
                { text: "Build an NPU Template", link: "/userguide/scenarios/on-prem-inference-template/build-inference-template/" },
              ],
            },
            {
              text: "On-Prem Model Deployment & Status Check",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-prem-model-deployment-status/" },
                { text: "Deploy and Check a Model", link: "/userguide/scenarios/on-prem-model-deployment-status/deploy-and-check/" },
              ],
            },
            {
              text: "On-Prem New Model Template Preparation & Deployment",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/new-model-template-inference/" },
                { text: "New Model Template Preparation & Deployment Guide", link: "/userguide/scenarios/new-model-template-inference/template-deployment-guide" },
              ],
            },
            {
              text: "On-Prem Development, Training & Assets",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-prem-dev-training-assets/" },
                { text: "Development and Training Workflow", link: "/userguide/scenarios/on-prem-dev-training-assets/development-training-workflow" },
              ],
            },
            {
              text: "On-Prem Resource Metering & Monitoring",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-prem-resource-metering-monitoring/" },
                { text: "Tenant NPU Quotas", link: "/userguide/scenarios/on-prem-resource-metering-monitoring/tenant-quotas/" },
                { text: "Device, Node, and Workload Monitoring", link: "/userguide/scenarios/on-prem-resource-metering-monitoring/resource-monitoring/" },
                { text: "Monthly Metering Reconciliation", link: "/userguide/scenarios/on-prem-resource-metering-monitoring/metering-reconciliation/" },
              ],
            },
            {
              text: "On Cloud Resource Access",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-cloud-resource-access/" },
                { text: "Quick Access and Access Overview", link: "/userguide/scenarios/on-cloud-resource-access/quick-access-overview/" },
                { text: "Cloud Platforms", link: "/userguide/scenarios/on-cloud-resource-access/Access-CloudType/" },
                { text: "Cloud Accounts", link: "/userguide/scenarios/on-cloud-resource-access/Cloud-Accounts/" },
                { text: "Resource Pools", link: "/userguide/scenarios/on-cloud-resource-access/Resource-Pools/" },
                { text: "Business-Region Authorization", link: "/userguide/scenarios/on-cloud-resource-access/Business-Region-Auth/" },
                { text: "Tenant-Cloud Authorization", link: "/userguide/scenarios/on-cloud-resource-access/Tenant-Cloud-Auth/" },
              ],
            },
            {
              text: "On Cloud Model Asset Publishing",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-cloud-model-asset-publishing/" },
                { text: "Runtime Images", link: "/userguide/scenarios/on-cloud-model-asset-publishing/Runtime-Images/" },
                { text: "Inference Frameworks", link: "/userguide/scenarios/on-cloud-model-asset-publishing/Frameworks/" },
                { text: "Model Assets", link: "/userguide/scenarios/on-cloud-model-asset-publishing/Models/" },
              ],
            },
            {
              text: "On Cloud Model Deployment & Calling",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-cloud-model-deployment-calling/" },
                { text: "Access Accounts", link: "/userguide/scenarios/on-cloud-model-deployment-calling/Access-Accounts/" },
                { text: "Quick Deployment", link: "/userguide/scenarios/on-cloud-model-deployment-calling/Quick-Deployment/" },
                { text: "My Deployments", link: "/userguide/scenarios/on-cloud-model-deployment-calling/My-Deployments/" },
              ],
            },
            {
              text: "Model Publishing Approval",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/model-publishing-approval/" },
                { text: "Model Review Workflow", link: "/userguide/scenarios/model-publishing-approval/review-workflow" },
              ],
            },
            {
              text: "Observability & Troubleshooting",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/observability-troubleshooting/" },
                { text: "Troubleshooting Workflow", link: "/userguide/scenarios/observability-troubleshooting/troubleshooting-workflow" },
              ],
            },
            {
              text: "Platform Governance & Access Control",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/platform-governance-access-control/" },
                { text: "Governance Workflow", link: "/userguide/scenarios/platform-governance-access-control/governance-workflow" },
              ],
            },
            {
              text: "Billing-Cycle Reconciliation & Settlement",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/billing-cycle-reconciliation-settlement/" },
                { text: "Reconciliation and Settlement Workflow", link: "/userguide/scenarios/billing-cycle-reconciliation-settlement/reconciliation-settlement-workflow" },
              ],
            },
            {
              text: "Provider Revenue & Settlement",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/provider-revenue-settlement/" },
                { text: "Revenue and Settlement Workflow", link: "/userguide/scenarios/provider-revenue-settlement/revenue-settlement-workflow" },
              ],
            },
            {
              text: "Project, Key & Budget Governance",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/project-key-budget-governance/" },
                { text: "Project and Key Workflow", link: "/userguide/scenarios/project-key-budget-governance/project-key-workflow" },
              ],
            },
            {
              text: "Member Quota Request & Allocation",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/member-quota-application-allocation/" },
                { text: "Member Quota Workflow", link: "/userguide/scenarios/member-quota-application-allocation/quota-workflow" },
              ],
            },
            {
              text: "On-Prem Runtime Images & Storage",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-prem-runtime-storage-foundation/" },
                { text: "Runtime Image and Storage Workflow", link: "/userguide/scenarios/on-prem-runtime-storage-foundation/runtime-storage-workflow" },
              ],
            },
            {
              text: "API Rate-Control Release & Audit",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/api-rate-control-release-audit/" },
                { text: "Rate-Control Release and Audit Workflow", link: "/userguide/scenarios/api-rate-control-release-audit/rate-control-workflow" },
              ],
            },
            {
              text: "On-Cloud Scheduling Policies",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/on-cloud-scheduling-policy/" },
                { text: "Scheduling Policy Workflow", link: "/userguide/scenarios/on-cloud-scheduling-policy/scheduling-policy-workflow" },
              ],
            },
            {
              text: "License Lifecycle Management",
              collapsed: true,
              items: [
                { text: "Scenario Overview", link: "/userguide/scenarios/license-lifecycle-management/" },
                { text: "License Lifecycle Workflow", link: "/userguide/scenarios/license-lifecycle-management/license-lifecycle-workflow" },
              ],
            },
          ],
        },
      ]
    }
  ],
  "/usermanual/": [
    {
      text: "User Manual",
      collapsed: false,
      items: [
        { text: "Manual Overview", link: "/usermanual/" },
        {
          text: "Model Services",
          collapsed: false,
          items: [
            {
              text: "Operator",
              collapsed: false,
              items: [
                {
                  text: "Settings",
                  collapsed: false,
                  items: [
                    { text: "Meta Models", link: "/usermanual/model-services/operator/settings/meta-models/" },
                    { text: "Model Templates", link: "/usermanual/model-services/operator/settings/model-templates/" },
                    { text: "Tags", link: "/usermanual/model-services/operator/settings/tags/" },
                    { text: "Model Sources", link: "/usermanual/model-services/operator/settings/model-source/" },
                  ]
                },
                {
                  text: "Approvals",
                  collapsed: false,
                  items: [
                    { text: "Model Reviews", link: "/usermanual/model-services/operator/approvals/model-reviews/" },
                  ]
                },
                {
                  text: "Platform Call Analytics",
                  collapsed: false,
                  items: [
                    { text: "Overview", link: "/usermanual/model-services/operator/platform-calls/overview/" },
                    { text: "Model Sources", link: "/usermanual/model-services/operator/platform-calls/model-sources/" },
                    { text: "Meta Models", link: "/usermanual/model-services/operator/platform-calls/meta-models/" },
                    { text: "Customers", link: "/usermanual/model-services/operator/platform-calls/customers/" },
                    { text: "Client Sources", link: "/usermanual/model-services/operator/platform-calls/call-sources/" },
                  ]
                },
              ]
            },
            {
              text: "Provider & End User",
              collapsed: false,
              items: [
                {
                  text: "Discover",
                  collapsed: false,
                  items: [
                    { text: "Models", link: "/usermanual/model-services/user/discover/models/" },
                  ]
                },
                {
                  text: "Playground",
                  collapsed: false,
                  items: [
                    { text: "Text", link: "/usermanual/model-services/user/playground/text/" },
                    { text: "Images", link: "/usermanual/model-services/user/playground/images/" },
                    { text: "Video", link: "/usermanual/model-services/user/playground/video/" },
                    { text: "Audio", link: "/usermanual/model-services/user/playground/audio/" },
                  ]
                },
                {
                  text: "Studio",
                  collapsed: false,
                  items: [
                    { text: "My Models", link: "/usermanual/model-services/user/studio/my-models/" },
                    { text: "My Deployments", link: "/usermanual/model-services/user/studio/my-deployments/" },
                    { text: "My Credentials", link: "/usermanual/model-services/user/studio/credentials/" },
                  ]
                },
                {
                  text: "Usage & Earnings",
                  collapsed: false,
                  items: [
                    { text: "Model Earnings", link: "/usermanual/model-services/user/usage-earnings/model-earnings/" },
                    { text: "Model Usage", link: "/usermanual/model-services/user/usage-earnings/model-usage/" },
                  ]
                },
                {
                  text: "My Calls",
                  collapsed: false,
                  items: [
                    { text: "Overview", link: "/usermanual/model-services/user/my-calls/overview/" },
                    { text: "Members", link: "/usermanual/model-services/user/my-calls/members/" },
                    { text: "Projects", link: "/usermanual/model-services/user/my-calls/projects/" },
                    { text: "Client Sources", link: "/usermanual/model-services/user/my-calls/client-sources/" },
                    { text: "Models", link: "/usermanual/model-services/user/my-calls/models/" },
                    { text: "Call Logs", link: "/usermanual/model-services/user/my-calls/call-logs/" },
                  ]
                },
                {
                  text: "Customer Calls",
                  collapsed: false,
                  items: [
                    { text: "Overview", link: "/usermanual/model-services/user/provider-calls/overview/" },
                    { text: "Models", link: "/usermanual/model-services/user/provider-calls/models/" },
                    { text: "Customers", link: "/usermanual/model-services/user/provider-calls/customers/" },
                    { text: "Client Sources", link: "/usermanual/model-services/user/provider-calls/client-sources/" },
                    { text: "Call Logs", link: "/usermanual/model-services/user/provider-calls/call-logs/" },
                  ]
                },
              ]
            },
          ]
        },
        {
          text: "AI Infra(On-Cloud)",
          collapsed: false,
          items: [
            {
              text: "Operator",
              collapsed: false,
              items: [
                {
                  text: "Access Workbench",
                  collapsed: false,
                  items: [
                    { text: "Access Overview", link: "/usermanual/ai-infra-on-cloud/operator/access-workbench/access-overview/" },
                    { text: "Quick Access", link: "/usermanual/ai-infra-on-cloud/operator/access-workbench/quick-start/" },
                  ]
                },
                {
                  text: "Access Management",
                  collapsed: false,
                  items: [
                    { text: "Cloud Platforms", link: "/usermanual/ai-infra-on-cloud/operator/access-management/cloud-platforms/" },
                    { text: "Resource Pools", link: "/usermanual/ai-infra-on-cloud/operator/access-management/resource-pools/" },
                    { text: "Cloud Accounts", link: "/usermanual/ai-infra-on-cloud/operator/access-management/cloud-accounts/" },
                  ]
                },
                {
                  text: "Authorization Management",
                  collapsed: false,
                  items: [
                    { text: "Tenant-Cloud Auth", link: "/usermanual/ai-infra-on-cloud/operator/auth-management/tenant-cloud-auth/" },
                    { text: "Business-Region Auth", link: "/usermanual/ai-infra-on-cloud/operator/auth-management/business-region-auth/" },
                  ]
                },
                {
                  text: "Deploy Assets",
                  collapsed: false,
                  items: [
                    { text: "Models", link: "/usermanual/ai-infra-on-cloud/operator/deploy-assets/models/" },
                    { text: "Frameworks", link: "/usermanual/ai-infra-on-cloud/operator/deploy-assets/frameworks/" },
                    { text: "Model Asset Migration", link: "/usermanual/ai-infra-on-cloud/operator/deploy-assets/asset-migration/" },
                    { text: "Runtime Images", link: "/usermanual/ai-infra-on-cloud/operator/deploy-assets/runtime-images/" },
                  ]
                },
                {
                  text: "Scheduling Governance",
                  collapsed: false,
                  items: [
                    { text: "Policies", link: "/usermanual/ai-infra-on-cloud/operator/scheduling-governance/policies/" },
                  ]
                },
              ]
            },
            {
              text: "User",
              collapsed: false,
              items: [
                {
                  text: "Model Services",
                  collapsed: false,
                  items: [
                    { text: "Quick Deployment", link: "/usermanual/ai-infra-on-cloud/user/model-services/quick-deployment/" },
                    { text: "My Deployments", link: "/usermanual/ai-infra-on-cloud/user/model-services/my-deployments/" },
                  ]
                },
                {
                  text: "Access Management",
                  collapsed: false,
                  items: [
                    { text: "Access Accounts", link: "/usermanual/ai-infra-on-cloud/user/access-management/access-accounts/" },
                  ]
                },
              ]
            },
          ]
        },
        {
          text: "AI Infra(On-Prem)",
          collapsed: false,
          items: [
            {
              text: "Operator",
              collapsed: false,
              items: [
                {
                  text: "Resource Pools",
                  collapsed: false,
                  items: [
                    { text: "Regions & Zones", link: "/usermanual/ai-infra-on-prem/operator/resource-pools/regions-zones/" },
                    { text: "Clusters", link: "/usermanual/ai-infra-on-prem/operator/resource-pools/clusters/" },
                    { text: "Accelerators", link: "/usermanual/ai-infra-on-prem/operator/resource-pools/accelerators/" },
                    { text: "Resource Specs", link: "/usermanual/ai-infra-on-prem/operator/resource-pools/resource-specs/" },
                    { text: "Image Services", link: "/usermanual/ai-infra-on-prem/operator/resource-pools/image-services/" },
                    { text: "Object Storage", link: "/usermanual/ai-infra-on-prem/operator/resource-pools/object-storage/" },
                    { text: "Block Storage", link: "/usermanual/ai-infra-on-prem/operator/resource-pools/block-storage/" },
                    { text: "File Storage", link: "/usermanual/ai-infra-on-prem/operator/resource-pools/file-storage/" },
                  ],
                },
                {
                  text: "Templates",
                  collapsed: false,
                  items: [
                    { text: "Models", link: "/usermanual/ai-infra-on-prem/operator/templates/models/" },
                    { text: "Frames", link: "/usermanual/ai-infra-on-prem/operator/templates/frames/" },
                    { text: "Inference Templates", link: "/usermanual/ai-infra-on-prem/operator/templates/inference-templates/" },
                    { text: "VRAM Config", link: "/usermanual/ai-infra-on-prem/operator/templates/vram-config/" },
                  ],
                },
                {
                  text: "Quotas & Metering",
                  collapsed: false,
                  items: [
                    { text: "Usage Limits", link: "/usermanual/ai-infra-on-prem/operator/quotas-metering/usage-limits/" },
                    { text: "Monthly Usage", link: "/usermanual/ai-infra-on-prem/operator/quotas-metering/monthly-usage/" },
                  ],
                },
                {
                  text: "Monitoring",
                  collapsed: false,
                  items: [
                    { text: "Overview", link: "/usermanual/ai-infra-on-prem/operator/monitoring/overview/" },
                    { text: "Clusters", link: "/usermanual/ai-infra-on-prem/operator/monitoring/clusters/" },
                    { text: "Nodes", link: "/usermanual/ai-infra-on-prem/operator/monitoring/nodes/" },
                    { text: "Devices", link: "/usermanual/ai-infra-on-prem/operator/monitoring/devices/" },
                    { text: "Jobs", link: "/usermanual/ai-infra-on-prem/operator/monitoring/jobs/" },
                  ],
                },
                {
                  text: "System",
                  collapsed: false,
                  items: [
                    { text: "System Setting", link: "/usermanual/ai-infra-on-prem/operator/system/system-setting/" },
                  ],
                },
              ],
            },
            {
              text: "User",
              collapsed: false,
              items: [
                { text: "Overview", link: "/usermanual/ai-infra-on-prem/user/overview/" },
                {
                  text: "Model Deployment",
                  collapsed: false,
                  items: [
                    { text: "Templates", link: "/usermanual/ai-infra-on-prem/user/model-deployment/templates/" },
                    { text: "Instances", link: "/usermanual/ai-infra-on-prem/user/model-deployment/instances/" },
                  ],
                },
                {
                  text: "Dev Resources",
                  collapsed: false,
                  items: [
                    { text: "Online IDE", link: "/usermanual/ai-infra-on-prem/user/dev-resources/online-ide/" },
                    { text: "Runtime Instances", link: "/usermanual/ai-infra-on-prem/user/dev-resources/runtime-instances/" },
                  ],
                },
                {
                  text: "Storage",
                  collapsed: false,
                  items: [
                    { text: "Object Storage", link: "/usermanual/ai-infra-on-prem/user/storage/object-storage/" },
                    { text: "Block Storage", link: "/usermanual/ai-infra-on-prem/user/storage/block-storage/" },
                    { text: "File Storage", link: "/usermanual/ai-infra-on-prem/user/storage/file-storage/" },
                  ],
                },
                {
                  text: "Extensions",
                  collapsed: false,
                  items: [
                    { text: "Images", link: "/usermanual/ai-infra-on-prem/user/extensions/images/" },
                  ],
                },
                {
                  text: "Quotas & Usage",
                  collapsed: false,
                  items: [
                    { text: "Usage", link: "/usermanual/ai-infra-on-prem/user/quotas-usage/usage/" },
                    { text: "Quotas", link: "/usermanual/ai-infra-on-prem/user/quotas-usage/quotas/" },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: "Billing",
          collapsed: false,
          items: [
            {
              text: "Operator",
              collapsed: false,
              items: [
                {
                  text: "Finance Operations",
                  collapsed: false,
                  items: [
                    { text: "Today Tasks", link: "/usermanual/billing/operator/finance-operations/today-tasks/" },
                    { text: "Monthly Overview", link: "/usermanual/billing/operator/finance-operations/monthly-overview/" },
                    { text: "Settlement List", link: "/usermanual/billing/operator/finance-operations/settlement-list/" },
                    { text: "Financial Accounts", link: "/usermanual/billing/operator/finance-operations/financial-accounts/" },
                    { text: "Reconciliation Center", link: "/usermanual/billing/operator/finance-operations/reconciliation-center/" },
                    { text: "Account Adjustment", link: "/usermanual/billing/operator/finance-operations/account-adjustment/" },
                  ],
                },
                {
                  text: "Customer Billing",
                  collapsed: false,
                  items: [
                    { text: "Customer Overview", link: "/usermanual/billing/operator/customer-billing/customer-overview/" },
                    { text: "Top-up Orders", link: "/usermanual/billing/operator/customer-billing/top-up-orders/" },
                    { text: "Top-up Approvals", link: "/usermanual/billing/operator/customer-billing/top-up-approvals/" },
                    { text: "Business Units", link: "/usermanual/billing/operator/customer-billing/business-units/" },
                  ],
                },
                {
                  text: "License",
                  collapsed: false,
                  items: [
                    { text: "License", link: "/usermanual/billing/operator/license/license/" },
                  ],
                },
              ],
            },
            {
              text: "Provider & End User",
              collapsed: false,
              items: [
                {
                  text: "Earnings",
                  collapsed: false,
                  items: [
                    { text: "Revenue", link: "/usermanual/billing/user/earnings/revenue/" },
                    { text: "Settlements", link: "/usermanual/billing/user/earnings/settlements/" },
                    { text: "Customers", link: "/usermanual/billing/user/earnings/customers/" },
                  ],
                },
                {
                  text: "Billing",
                  collapsed: false,
                  items: [
                    { text: "Overview", link: "/usermanual/billing/user/billing/overview/" },
                    { text: "Quota Governance", link: "/usermanual/billing/user/billing/quota-governance/" },
                    { text: "Transactions", link: "/usermanual/billing/user/billing/transactions/" },
                    { text: "Top-up Orders", link: "/usermanual/billing/user/billing/top-up-orders/" },
                    { text: "Monthly Bill", link: "/usermanual/billing/user/billing/monthly-bill/" },
                    { text: "Top-up Requests", link: "/usermanual/billing/user/billing/top-up-requests/" },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: "Settings",
          collapsed: false,
          items: [
            {
              text: "Operator",
              collapsed: false,
              items: [
                {
                  text: "Personal",
                  collapsed: false,
                  items: [
                    { text: "My Keys", link: "/usermanual/settings/operator/personal/my-keys/" },
                    { text: "Profile", link: "/usermanual/settings/operator/personal/profile/" },
                  ],
                },
                {
                  text: "Members & Roles",
                  collapsed: false,
                  items: [
                    { text: "Members", link: "/usermanual/settings/operator/members-roles/members/" },
                    { text: "Roles", link: "/usermanual/settings/operator/members-roles/roles/" },
                  ],
                },
                {
                  text: "Tenants",
                  collapsed: false,
                  items: [
                    { text: "Tenants", link: "/usermanual/settings/operator/tenants/tenants/" },
                    { text: "Tenant Settings", link: "/usermanual/settings/operator/tenants/tenant-settings/" },
                  ],
                },
                {
                  text: "Activity & Notifications",
                  collapsed: false,
                  items: [
                    { text: "Operation Logs", link: "/usermanual/settings/operator/activity-notifications/operation-logs/" },
                    { text: "Notification Preferences", link: "/usermanual/settings/operator/activity-notifications/notification-settings/" },
                    { text: "Contacts", link: "/usermanual/settings/operator/activity-notifications/contacts/" },
                    { text: "My Notifications", link: "/usermanual/settings/operator/activity-notifications/inbox/" },
                  ],
                },
                {
                  text: "System Settings",
                  collapsed: false,
                  items: [
                    { text: "Platform Settings", link: "/usermanual/settings/operator/system-settings/platform-settings/" },
                    { text: "Login Properties", link: "/usermanual/settings/operator/system-settings/login-properties/" },
                    { text: "Notification Audit", link: "/usermanual/settings/operator/system-settings/notification-center/" },
                    { text: "Notification Governance", link: "/usermanual/settings/operator/system-settings/notification-config/" },
                  ],
                },
                {
                  text: "API Rate Control",
                  collapsed: false,
                  items: [
                    { text: "Overview", link: "/usermanual/settings/operator/api-rate-control/overview/" },
                    { text: "Rule Management", link: "/usermanual/settings/operator/api-rate-control/rule-management/" },
                    { text: "Observability Audit", link: "/usermanual/settings/operator/api-rate-control/observability-audit/" },
                    { text: "Node Cache", link: "/usermanual/settings/operator/api-rate-control/node-cache/" },
                    { text: "Publish Center", link: "/usermanual/settings/operator/api-rate-control/publish-center/" },
                  ],
                },
              ],
            },
            {
              text: "Provider & End User",
              collapsed: false,
              items: [
                {
                  text: "Personal",
                  collapsed: false,
                  items: [
                    { text: "Dashboard", link: "/usermanual/settings/user/personal/dashboard/" },
                    { text: "My Quota", link: "/usermanual/settings/user/personal/my-quota/" },
                    { text: "Projects", link: "/usermanual/settings/user/personal/projects/" },
                    { text: "My Keys", link: "/usermanual/settings/user/personal/my-keys/" },
                    { text: "Profile", link: "/usermanual/settings/user/personal/profile/" },
                  ],
                },
                {
                  text: "Members & Roles",
                  collapsed: false,
                  items: [
                    { text: "Members", link: "/usermanual/settings/user/members-roles/team-members/" },
                    { text: "Roles", link: "/usermanual/settings/user/members-roles/roles/" },
                    { text: "Member Quotas", link: "/usermanual/settings/user/members-roles/member-quotas/" },
                    { text: "Quota Approvals", link: "/usermanual/settings/user/members-roles/quota-requests/" },
                  ],
                },
                {
                  text: "Tenants",
                  collapsed: false,
                  items: [
                    { text: "Usage Log", link: "/usermanual/settings/user/organizations/usage-log/" },
                    { text: "Tenant Settings", link: "/usermanual/settings/user/organizations/org-settings/" },
                  ],
                },
                {
                  text: "Activity & Notifications",
                  collapsed: false,
                  items: [
                    { text: "Operation Logs", link: "/usermanual/settings/user/activity-notifications/operation-logs/" },
                    { text: "Notification Preferences", link: "/usermanual/settings/user/activity-notifications/notification-settings/" },
                    { text: "Contacts", link: "/usermanual/settings/user/activity-notifications/contacts/" },
                    { text: "My Notifications", link: "/usermanual/settings/user/activity-notifications/inbox/" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  "/practices/": [
    {
      text: "Best Practices",
      items: [
        {
          text: "Technical Practices",
          link: "/practices/technical/",
          collapsed: false,
          items: [
            {
              text: "AI Coding Tool Integration",
              collapsed: false,
              items: [
                { text: "Cherry Studio", link: "/practices/technical/cherry-studio/" },
                { text: "Claude Code", link: "/practices/technical/claude-code/" },
                { text: "Claude Code Plugin", link: "/practices/technical/claude-code-plugin/" },
                { text: "Cline", link: "/practices/technical/cline/" },
                { text: "Codex", link: "/practices/technical/codex/" },
                { text: 'Codex Desktop (CC Switch)', link: '/practices/technical/codex-desktop/' },
                { text: "Crush", link: "/practices/technical/crush/" },
                { text: "Cursor", link: "/practices/technical/cursor/" },
                { text: "DeepSeek Harness", link: "/practices/technical/deepseek-harness/" },
                { text: "DeepSeek Harness Plugin", link: "/practices/technical/deepseek-harness-plugin/" },
                { text: "Kilo Code", link: "/practices/technical/kilo-code/" },
                { text: "Open Code", link: "/practices/technical/open-code/" },
                { text: "Roo Code", link: "/practices/technical/roo-code/" },
              ]
            },
            {
              text: "AI Applications and Workflows",
              collapsed: false,
              items: [
                { text: "Dify", link: "/practices/technical/dify/" },
                { text: "n8n", link: "/practices/technical/n8n/" },
                { text: "New API", link: "/practices/technical/new-api/" },
                { text: "Open WebUI", link: "/practices/technical/open-webui/" },
                { text: "OpenClaw", link: "/practices/technical/openclaw/" },
                { text: "WorkSwarm", link: "/practices/technical/workswarm/" },
              ]
            },
          ]
        },
        {
          text: "Project Practices",
          link: "/practices/project/",
          collapsed: false,
          items: [
            { text: "Multi-Compute Pool Heterogeneous Inference Scheduling Best Practice", link: "/practices/project/multi-compute-pool-heterogeneous-inference-scheduling" },
            { text: "Single-Node Multi-Card Multi-Model Deployment Best Practice", link: "/practices/project/single-node-multi-card-multi-model-deployment" },
            { text: "Model Auto-Download and Inference Template Validation Best Practice", link: "/practices/project/model-auto-download-and-inference-template-validation" }
          ]
        }
      ]
    }
  ],
  "/api/": [
    {
      text: "API Reference",
      link: "/api/",
      items: [
        {
          text: "Model API (OpenAPI)",
          collapsed: false,
          items: [
            { text: "Overview", link: "/api/openapi/" },
          ],
        },
        {
          text: "Platform API",
          collapsed: false,
          items: [
            { text: "Overview", link: "/api/system-api/" },
            { text: "Authentication and signing", link: "/api/system-api/authentication" },
            { text: "Get caller roles", link: "/api/system-api/endpoints" },
          ],
        },
        {
          text: "Protocol Compatibility",
          collapsed: false,
          items: [
            {
              text: "Volcengine Ark Compatible API",
              collapsed: false,
              items: [
                { text: "Overview", link: "/api/protocol-compatibility/volcengine/" },
                { text: "Authentication and signing", link: "/api/protocol-compatibility/volcengine/authentication" },
                { text: "Private portrait asset workflow", link: "/api/protocol-compatibility/volcengine/guide" },
                {
                  text: "Real-person verification",
                  collapsed: true,
                  items: [
                    { text: "Start real-person verification H5", link: "/api/protocol-compatibility/volcengine/verification/create-session" },
                    { text: "Get the verified person’s Asset Group ID", link: "/api/protocol-compatibility/volcengine/verification/get-result" },
                  ],
                },
                {
                  text: "Asset group management",
                  collapsed: true,
                  items: [
                    { text: "Create an asset group", link: "/api/protocol-compatibility/volcengine/asset-groups/create" },
                    { text: "Get an asset group", link: "/api/protocol-compatibility/volcengine/asset-groups/get" },
                    { text: "List asset groups", link: "/api/protocol-compatibility/volcengine/asset-groups/list" },
                    { text: "Update an asset group", link: "/api/protocol-compatibility/volcengine/asset-groups/update" },
                    { text: "Delete an asset group", link: "/api/protocol-compatibility/volcengine/asset-groups/delete" },
                  ],
                },
                {
                  text: "Asset management",
                  collapsed: true,
                  items: [
                    { text: "Create an asset", link: "/api/protocol-compatibility/volcengine/assets/create" },
                    { text: "Get an asset", link: "/api/protocol-compatibility/volcengine/assets/get" },
                    { text: "List assets", link: "/api/protocol-compatibility/volcengine/assets/list" },
                    { text: "Update an asset", link: "/api/protocol-compatibility/volcengine/assets/update" },
                    { text: "Delete an asset", link: "/api/protocol-compatibility/volcengine/assets/delete" },
                  ],
                },
                {
                  text: "Video generation",
                  collapsed: true,
                  items: [
                    { text: "Create a video generation task", link: "/api/protocol-compatibility/volcengine/video/create-task" },
                    { text: "Get a video generation task", link: "/api/protocol-compatibility/volcengine/video/get-task" },
                  ],
                },
                { text: "Error handling and troubleshooting", link: "/api/protocol-compatibility/volcengine/errors" },
              ],
            },
          ],
        },
      ],
    },
  ],
  "/operations/": [
    {
      text: "Operations Center",
      items: [
        {
          text: "Monitor Matrix",
          collapsed: false,
          items: [
            {
              text: "Metis InfluxDB Data Dictionary",
              link: "/operations/monitor-matrix/metis-influxdb-data-dictionary"
            }
          ]
        }
      ]
    }
  ],
  "/operations/admin-portal-manual/": [
    {
      text: "Admin Portal Manual",
      collapsed: false,
      items: [
        {
          text: "User", link: "/operations/admin-portal-manual/user",
        }
      ]
    }
  ],
  "/operations/om-guide/": [
    {
      text: "O&M Guide",
      collapsed: false,
      items: [
        {
          text: "User", link: "/operations/om-guide/user",
        }
      ]
    }
  ],
  "/others/faq/": [
    {
      text: "FAQ",
      collapsed: false,
      items: [
          { text: "General", link: "/others/faq/general" },
          { text: "Platform", link: "/others/faq/platform" },
          { text: "Compute", link: "/others/faq/compute" },
          { text: "Models", link: "/others/faq/model" },
          { text: "Inference", link: "/others/faq/inference" },
          { text: "Ops & Security", link: "/others/faq/ops" },
      ]
    }
  ],
  "/others/upgrade/": [
    {
      text: "Upgrade Notes",
      collapsed: false,
      items: [
        {
          text: "Model Business Upgrade (2026-11-02)",
          link: "/others/upgrade/model-business-upgrade-2026-11/",
        },
      ],
    }
  ],
  "/others/release-notes/": [
    {
      text: "Release Notes",
      link: "/others/release-notes/",
      collapsed: false,
    }
  ],
}
