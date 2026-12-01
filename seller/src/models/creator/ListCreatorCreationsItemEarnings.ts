import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorCreationsItemEarnings {
  unit: string;
  amount: string;
  count: number;
}

export function ListCreatorCreationsItemEarningsFromJSON(json: any): ListCreatorCreationsItemEarnings {
  return ListCreatorCreationsItemEarningsFromJSONTyped(json, false);
}

export function ListCreatorCreationsItemEarningsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationsItemEarnings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unit': json['unit'],
    'amount': json['amount'],
    'count': json['count'],
  };
}

export function ListCreatorCreationsItemEarningsToJSON(value?: ListCreatorCreationsItemEarnings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unit': value.unit,
    'amount': value.amount,
    'count': value.count,
  };
}

