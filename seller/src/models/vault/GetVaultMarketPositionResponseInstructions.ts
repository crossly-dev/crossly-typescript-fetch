import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPositionResponseInstructions {
  id: string;
  kind: string;
  status: string;
  ref?: string | null;
  error?: string | null;
  createdAt: Date;
}

export function GetVaultMarketPositionResponseInstructionsFromJSON(json: any): GetVaultMarketPositionResponseInstructions {
  return GetVaultMarketPositionResponseInstructionsFromJSONTyped(json, false);
}

export function GetVaultMarketPositionResponseInstructionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponseInstructions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'status': json['status'],
    'ref': !exists(json, 'ref') ? undefined : json['ref'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetVaultMarketPositionResponseInstructionsToJSON(value?: GetVaultMarketPositionResponseInstructions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'status': value.status,
    'ref': value.ref,
    'error': value.error,
    'createdAt': (value.createdAt.toISOString()),
  };
}

