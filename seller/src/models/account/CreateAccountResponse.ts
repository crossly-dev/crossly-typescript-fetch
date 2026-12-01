import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountResponse {
  id: string;
  platform: string;
  accountSlot: number;
  region: string;
  proxyAssigned: boolean;
}

export function CreateAccountResponseFromJSON(json: any): CreateAccountResponse {
  return CreateAccountResponseFromJSONTyped(json, false);
}

export function CreateAccountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'accountSlot': json['accountSlot'],
    'region': json['region'],
    'proxyAssigned': json['proxyAssigned'],
  };
}

export function CreateAccountResponseToJSON(value?: CreateAccountResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'region': value.region,
    'proxyAssigned': value.proxyAssigned,
  };
}

