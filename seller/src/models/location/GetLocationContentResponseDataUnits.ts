import { exists, mapValues } from '../../runtime.ts';
export interface GetLocationContentResponseDataUnits {
  id: string;
  inventoryItemId: string;
  title?: string | null;
  sku?: string | null;
  status: string;
}

export function GetLocationContentResponseDataUnitsFromJSON(json: any): GetLocationContentResponseDataUnits {
  return GetLocationContentResponseDataUnitsFromJSONTyped(json, false);
}

export function GetLocationContentResponseDataUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLocationContentResponseDataUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'inventoryItemId': json['inventoryItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'status': json['status'],
  };
}

export function GetLocationContentResponseDataUnitsToJSON(value?: GetLocationContentResponseDataUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'inventoryItemId': value.inventoryItemId,
    'title': value.title,
    'sku': value.sku,
    'status': value.status,
  };
}

