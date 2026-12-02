export type UserRole = 'platform_admin' | 'therapist' | 'client' | 'educator' | 'support';

export interface HealthStatus {
  status: 'ok';
  service: string;
  timestamp: string;
}
