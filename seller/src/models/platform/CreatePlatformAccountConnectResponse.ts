import { exists, mapValues } from '../../runtime.ts';
export interface CreatePlatformAccountConnectResponse {
  status: string;
  accountId: string;
  needsFirstSync: boolean;
}

export function CreatePlatformAccountConnectResponseFromJSON(json: any): CreatePlatformAccountConnectResponse {
  return CreatePlatformAccountConnectResponseFromJSONTyped(json, false);
}

export function CreatePlatformAccountConnectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountConnectResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'accountId': json['accountId'],
    'needsFirstSync': json['needsFirstSync'],
  };
}

export function CreatePlatformAccountConnectResponseToJSON(value?: CreatePlatformAccountConnectResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'accountId': value.accountId,
    'needsFirstSync': value.needsFirstSync,
  };
}

