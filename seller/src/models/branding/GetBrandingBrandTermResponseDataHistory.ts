import { exists, mapValues } from '../../runtime.ts';
export interface GetBrandingBrandTermResponseDataHistory {
  id: string;
  createdAt: Date;
  version: number;
  partnerId: string;
  terms: { [key: string]: any; };
  changedBy?: string | null;
}

export function GetBrandingBrandTermResponseDataHistoryFromJSON(json: any): GetBrandingBrandTermResponseDataHistory {
  return GetBrandingBrandTermResponseDataHistoryFromJSONTyped(json, false);
}

export function GetBrandingBrandTermResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandTermResponseDataHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'version': json['version'],
    'partnerId': json['partnerId'],
    'terms': json['terms'],
    'changedBy': !exists(json, 'changedBy') ? undefined : json['changedBy'],
  };
}

export function GetBrandingBrandTermResponseDataHistoryToJSON(value?: GetBrandingBrandTermResponseDataHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'version': value.version,
    'partnerId': value.partnerId,
    'terms': value.terms,
    'changedBy': value.changedBy,
  };
}

