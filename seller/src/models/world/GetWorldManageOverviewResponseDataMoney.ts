import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageOverviewResponseDataMoney {
  days: number;
  inCents: number;
  outCents: number;
  netCents: number;
}

export function GetWorldManageOverviewResponseDataMoneyFromJSON(json: any): GetWorldManageOverviewResponseDataMoney {
  return GetWorldManageOverviewResponseDataMoneyFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataMoneyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataMoney {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'inCents': json['inCents'],
    'outCents': json['outCents'],
    'netCents': json['netCents'],
  };
}

export function GetWorldManageOverviewResponseDataMoneyToJSON(value?: GetWorldManageOverviewResponseDataMoney | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'inCents': value.inCents,
    'outCents': value.outCents,
    'netCents': value.netCents,
  };
}

