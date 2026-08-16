export interface ContactMessage {
  id: number;
  naam: string;
  email: string;
  telefoon?: string;
  bericht: string;
  gelezen: boolean;
  createdAt: string;
}
