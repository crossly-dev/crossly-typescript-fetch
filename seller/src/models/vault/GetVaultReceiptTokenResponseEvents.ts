import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultReceiptTokenResponseEvents {
  kind: string;
  signature?: string | null;
  actor: string;
  at: string;
  explorerUrl?: string | null;
}

export function GetVaultReceiptTokenResponseEventsFromJSON(json: any): GetVaultReceiptTokenResponseEvents {
  return GetVaultReceiptTokenResponseEventsFromJSONTyped(json, false);
}

export function GetVaultReceiptTokenResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptTokenResponseEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'signature': !exists(json, 'signature') ? undefined : json['signature'],
    'actor': json['actor'],
    'at': json['at'],
    'explorerUrl': !exists(json, 'explorerUrl') ? undefined : json['explorerUrl'],
  };
}

export function GetVaultReceiptTokenResponseEventsToJSON(value?: GetVaultReceiptTokenResponseEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'signature': value.signature,
    'actor': value.actor,
    'at': value.at,
    'explorerUrl': value.explorerUrl,
  };
}

