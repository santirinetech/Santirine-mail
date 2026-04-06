export interface Email {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  date: string;
  read: boolean;
  starred: boolean;
  label?: "work" | "personal" | "social" | "promotions";
}

export const MOCK_EMAILS: Email[] = [
  {
    id: "1",
    sender: "Google Cloud",
    subject: "Alert: Your project SANTIRINE-MAIL-API is reaching quotas",
    preview: "Important information regarding your project's usage of the Google Cloud Platform APIs.",
    date: "10:45 AM",
    read: false,
    starred: true,
    label: "work",
  },
  {
    id: "2",
    sender: "Framer",
    subject: "The all-new Framer Motion is here!",
    preview: "Experience unprecedented performance with our latest animation engine update.",
    date: "昨天",
    read: true,
    starred: false,
    label: "social",
  },
  {
    id: "3",
    sender: "Samyra Santirine",
    subject: "Novas credenciais do banco de dados",
    preview: "Oi! Segue o acesso ao PostgreSQL prod para o projeto da Oracle.",
    date: "04 Apr",
    read: false,
    starred: false,
    label: "work",
  },
];
