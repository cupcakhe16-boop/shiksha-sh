import { UserRole } from './types';

export function getRoleFromQueryParams(): UserRole {
  if (typeof window === 'undefined') return null;
  
  const params = new URLSearchParams(window.location.search);
  const role = params.get('role');
  
  if (role === 'DISTRICT_OFFICER' || role === 'BLOCK_OFFICER') {
    return role;
  }
  
  return null;
}

export function setRole(role: UserRole): void {
  if (typeof window === 'undefined') return;
  
  if (role) {
    window.location.href = `?role=${role}`;
  } else {
    window.location.href = '/';
  }
}

export function getRoleLabel(role: UserRole): string {
  switch (role) {
    case 'DISTRICT_OFFICER':
      return 'District Education Officer';
    case 'BLOCK_OFFICER':
      return 'Block Education Officer';
    default:
      return 'Unknown Role';
  }
}

export function canAccessDistrict(role: UserRole): boolean {
  return role === 'DISTRICT_OFFICER';
}

export function canAccessBlock(role: UserRole): boolean {
  return role === 'BLOCK_OFFICER' || role === 'DISTRICT_OFFICER';
}

export function canAccessField(role: UserRole): boolean {
  return role === 'BLOCK_OFFICER';
}
