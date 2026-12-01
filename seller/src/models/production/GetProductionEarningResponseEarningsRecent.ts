import { exists, mapValues } from '../../runtime.ts';
export interface GetProductionEarningResponseEarningsRecent {
  id: string;
  deltaBaseUnits: string;
  memo?: string | null;
  unitId?: string | null;
  createdAt: string;
}

export function GetProductionEarningResponseEarningsRecentFromJSON(json: any): GetProductionEarningResponseEarningsRecent {
  return GetProductionEarningResponseEarningsRecentFromJSONTyped(json, false);
}

export function GetProductionEarningResponseEarningsRecentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionEarningResponseEarningsRecent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'deltaBaseUnits': json['deltaBaseUnits'],
    'memo': !exists(json, 'memo') ? undefined : json['memo'],
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
    'createdAt': json['createdAt'],
  };
}

export function GetProductionEarningResponseEarningsRecentToJSON(value?: GetProductionEarningResponseEarningsRecent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'deltaBaseUnits': value.deltaBaseUnits,
    'memo': value.memo,
    'unitId': value.unitId,
    'createdAt': value.createdAt,
  };
}

