import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketHallLoanResponseNext {
  week: number;
  key: string;
  title: string;
  startsAt: string;
  endsAt: string;
  /**
   * This week's exhibition.
   */
  current: boolean;
}

export function CreateVaultMarketHallLoanResponseNextFromJSON(json: any): CreateVaultMarketHallLoanResponseNext {
  return CreateVaultMarketHallLoanResponseNextFromJSONTyped(json, false);
}

export function CreateVaultMarketHallLoanResponseNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketHallLoanResponseNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'week': json['week'],
    'key': json['key'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'current': json['current'],
  };
}

export function CreateVaultMarketHallLoanResponseNextToJSON(value?: CreateVaultMarketHallLoanResponseNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'week': value.week,
    'key': value.key,
    'title': value.title,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'current': value.current,
  };
}

