import { exists, mapValues } from '../../runtime.ts';
export interface GetSponsoredAdBillingResponseDataGrants {
  id: string;
  baseUnits: string;
  memo?: string | null;
  expiresAt?: string | null;
  createdAt: string;
}

export function GetSponsoredAdBillingResponseDataGrantsFromJSON(json: any): GetSponsoredAdBillingResponseDataGrants {
  return GetSponsoredAdBillingResponseDataGrantsFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataGrantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataGrants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'baseUnits': json['baseUnits'],
    'memo': !exists(json, 'memo') ? undefined : json['memo'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'createdAt': json['createdAt'],
  };
}

export function GetSponsoredAdBillingResponseDataGrantsToJSON(value?: GetSponsoredAdBillingResponseDataGrants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'baseUnits': value.baseUnits,
    'memo': value.memo,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
  };
}

