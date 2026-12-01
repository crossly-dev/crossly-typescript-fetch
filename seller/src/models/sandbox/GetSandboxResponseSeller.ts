import { exists, mapValues } from '../../runtime.ts';
export interface GetSandboxResponseSeller {
  id: string;
  label: string;
  seedVersion: number;
  seededAt?: Date | null;
  lastResetAt?: Date | null;
}

export function GetSandboxResponseSellerFromJSON(json: any): GetSandboxResponseSeller {
  return GetSandboxResponseSellerFromJSONTyped(json, false);
}

export function GetSandboxResponseSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSandboxResponseSeller {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'seedVersion': json['seedVersion'],
    'seededAt': !exists(json, 'seededAt') ? undefined : (json['seededAt'] === null ? null : new Date(json['seededAt'])),
    'lastResetAt': !exists(json, 'lastResetAt') ? undefined : (json['lastResetAt'] === null ? null : new Date(json['lastResetAt'])),
  };
}

export function GetSandboxResponseSellerToJSON(value?: GetSandboxResponseSeller | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'seedVersion': value.seedVersion,
    'seededAt': value.seededAt === undefined ? undefined : (value.seededAt === null ? null : value.seededAt.toISOString()),
    'lastResetAt': value.lastResetAt === undefined ? undefined : (value.lastResetAt === null ? null : value.lastResetAt.toISOString()),
  };
}

