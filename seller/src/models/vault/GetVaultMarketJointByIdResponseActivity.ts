import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketJointByIdResponseActivity {
  seq: number;
  at: string;
  kind: string;
  what: string;
  by: string;
  source: string;
}

export function GetVaultMarketJointByIdResponseActivityFromJSON(json: any): GetVaultMarketJointByIdResponseActivity {
  return GetVaultMarketJointByIdResponseActivityFromJSONTyped(json, false);
}

export function GetVaultMarketJointByIdResponseActivityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseActivity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seq': json['seq'],
    'at': json['at'],
    'kind': json['kind'],
    'what': json['what'],
    'by': json['by'],
    'source': json['source'],
  };
}

export function GetVaultMarketJointByIdResponseActivityToJSON(value?: GetVaultMarketJointByIdResponseActivity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seq': value.seq,
    'at': value.at,
    'kind': value.kind,
    'what': value.what,
    'by': value.by,
    'source': value.source,
  };
}

