import type { PortfolioGroup, Project } from '../types/content';

// The detailed project log describes work for my current employer. It stays hidden
// (no cards, no detail pages, no featured project) until this is set back to true.
export const showProjectLog = false;

export const projects: Project[] = [
  {
    id: 'enterprise-ai-assistant',
    period: '2024',
    title: 'Enterprise AI Assistant',
    role: 'IT Project Manager & Developer',
    technologies: ['Azure AI', 'Python', 'RAG'],
    description: 'An internal AI assistant that answers questions from company knowledge.',
    fullDescription:
      'Led the introduction of an internal AI assistant that gives employees answers grounded in company documents, with a focus on data protection and controlled access.',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200',
    featured: true,
  },
  {
    id: 'digital-approval-workflow',
    period: '2025',
    title: 'Digital Approval Workflow',
    role: 'IT Project Manager',
    technologies: ['SharePoint Online', 'Power Platform'],
    description: 'A structured digital approval process replacing manual handling.',
    fullDescription:
      'Replaced a manual, paper-style approval process with a multi-stage digital workflow, including the required compliance checks.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'technical-documentation-platform',
    period: '2025',
    title: 'Technical Documentation Platform',
    role: 'IT Project Manager & Developer',
    technologies: ['SharePoint Online', 'Azure', 'ERP Integration'],
    description: 'A metadata-driven documentation platform connected to ERP master data.',
    fullDescription:
      'Designed a central, metadata-driven documentation platform that uses ERP master data to keep structure and classification consistent.',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'copilot-adoption',
    period: '2025',
    title: 'Microsoft Copilot Adoption',
    role: 'IT Project Manager & Enabler',
    technologies: ['Microsoft 365 Copilot', 'Copilot Studio'],
    description: 'Pilot, governance, and adoption for Microsoft Copilot.',
    fullDescription:
      'Guided a Copilot pilot from readiness through governance and business use cases, with a focus on enablement and adoption.',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'itsm-expansion',
    period: '2024',
    title: 'IT Service Management Expansion',
    role: 'IT Project Manager',
    technologies: ['Jira Service Management', 'Confluence'],
    description: 'Smarter ticket routing and asset transparency in IT service management.',
    fullDescription:
      'Improved IT service operations with AI-assisted ticket classification, better asset transparency, and more automated workflows.',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'legacy-app-modernization',
    period: '2024',
    title: 'Legacy App Modernization',
    role: 'IT Project Manager & Developer',
    technologies: ['Microsoft Dataverse', 'Power Apps', 'Power Automate'],
    description: 'Migration of a legacy business application to the Power Platform.',
    fullDescription:
      'Replaced a legacy custom application with a cloud-based Power Platform solution and rebuilt its core logic and automations.',
    imageUrl: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'citizen-developer-initiative',
    period: '2024',
    title: 'Citizen Developer Initiative',
    role: 'IT Project Manager & Strategist',
    technologies: ['Microsoft Power Platform'],
    description: 'A governance-backed enablement program for low-code self-service.',
    fullDescription:
      'Set up a citizen developer program with governance, guardrails, and training so business teams can build safely on the Power Platform.',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'document-processing-automation',
    period: '2023',
    title: 'Document Processing Automation',
    role: 'Solution Architect & Implementation',
    technologies: ['Power Platform', 'Azure OpenAI'],
    description: 'AI-assisted extraction of business data from incoming documents.',
    fullDescription:
      'Designed an automation that uses AI to extract and validate data from incoming business documents and hands it on for further processing.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'employee-app-integration',
    period: '2023',
    title: 'Employee App Integration',
    role: 'IT Project Manager',
    technologies: ['SharePoint Online', 'Microsoft Teams'],
    description: 'Integration of an employee communication app into Microsoft 365.',
    fullDescription:
      'Managed planning, integration, and rollout of an employee communication app within Microsoft 365.',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200',
  },
];

export const portfolioGroups: PortfolioGroup[] = [
  {
    title: 'AI & Future Workplace',
    subtitle: 'Strategy & Innovation',
    items: [
      {
        name: 'Enterprise AI & RAG',
        description: 'Secure knowledge retrieval architectures on Azure AI Search and internal enterprise content.',
      },
      {
        name: 'Microsoft Copilot Piloting',
        description: 'Governance, use-case design, and adoption programs for Copilot and agents.',
      },
      {
        name: 'AI-Powered ITSM',
        description: 'AI classification and smarter routing inside Atlassian service operations.',
      },
    ],
  },
  {
    title: 'Low-Code Strategy & Governance',
    subtitle: 'Enablement & Control',
    items: [
      {
        name: 'Citizen Developer Initiative',
        description: 'Operating model, guardrails, and training for Power Platform self-service.',
      },
      {
        name: 'Legacy App Modernization',
        description: 'Migration of legacy business applications to the Power Platform.',
      },
    ],
  },
  {
    title: 'Business Process Automation',
    subtitle: 'ERP & Integration',
    items: [
      {
        name: 'Document Processing Automation',
        description: 'AI-assisted document intake and automated hand-off into business systems.',
        highlight: true,
      },
      {
        name: 'Technical Documentation',
        description: 'Metadata-driven documentation platforms connected to ERP data.',
      },
      {
        name: 'Cross-Platform Integration',
        description: 'Pragmatic integration between business platforms and the Microsoft ecosystem.',
      },
    ],
  },
  {
    title: 'Compliance & Collaboration',
    subtitle: 'Security & Communication',
    items: [
      {
        name: 'High-Security Collaboration',
        description: 'Document collaboration setups tuned for regulated and legal use cases.',
        highlight: true,
      },
      {
        name: 'Workflow Compliance',
        description: 'Embedding checks and policy controls into operational business processes.',
      },
      {
        name: 'Employee Communication',
        description: 'Platform strategy and integration for modern internal communications.',
      },
    ],
  },
];
