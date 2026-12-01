import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxResetResponseSeller {
  id: string;
  label: string;
  email: string;
  seedVersion: number;
  seededAt?: Date | null;
  lastResetAt?: Date | null;
  lastActiveAt: Date;
  createdAt: Date;
}

export function CreateSandboxResetResponseSellerFromJSON(json: any): CreateSandboxResetResponseSeller {
  return CreateSandboxResetResponseSellerFromJSONTyped(json, false);
}

export function CreateSandboxResetResponseSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxResetResponseSeller {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'email': json['email'],
    'seedVersion': json['seedVersion'],
    'seededAt': !exists(json, 'seededAt') ? undefined : (json['seededAt'] === null ? null : new Date(json['seededAt'])),
    'lastResetAt': !exists(json, 'lastResetAt') ? undefined : (json['lastResetAt'] === null ? null : new Date(json['lastResetAt'])),
    'lastActiveAt': (new Date(json['lastActiveAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function CreateSandboxResetResponseSellerToJSON(value?: CreateSandboxResetResponseSeller | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'email': value.email,
    'seedVersion': value.seedVersion,
    'seededAt': value.seededAt === undefined ? undefined : (value.seededAt === null ? null : value.seededAt.toISOString()),
    'lastResetAt': value.lastResetAt === undefined ? undefined : (value.lastResetAt === null ? null : value.lastResetAt.toISOString()),
    'lastActiveAt': (value.lastActiveAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

