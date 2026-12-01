import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketWorldMarketOpenItemShow {
  id: string;
  status: string;
  scheduledAt?: string | null;
  href: string;
}

export function ListVaultMarketWorldMarketOpenItemShowFromJSON(json: any): ListVaultMarketWorldMarketOpenItemShow {
  return ListVaultMarketWorldMarketOpenItemShowFromJSONTyped(json, false);
}

export function ListVaultMarketWorldMarketOpenItemShowFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldMarketOpenItemShow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'scheduledAt': !exists(json, 'scheduledAt') ? undefined : json['scheduledAt'],
    'href': json['href'],
  };
}

export function ListVaultMarketWorldMarketOpenItemShowToJSON(value?: ListVaultMarketWorldMarketOpenItemShow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'scheduledAt': value.scheduledAt,
    'href': value.href,
  };
}

