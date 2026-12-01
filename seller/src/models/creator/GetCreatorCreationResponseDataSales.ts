import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorCreationsItemEarnings,
  ListCreatorCreationsItemEarningsFromJSON,
  ListCreatorCreationsItemEarningsFromJSONTyped,
  ListCreatorCreationsItemEarningsToJSON,
} from './ListCreatorCreationsItemEarnings.ts';

export interface GetCreatorCreationResponseDataSales {
  count: number;
  earnings: Array<ListCreatorCreationsItemEarnings>;
  /**
   * Cards sold only in boosters earn at set level (risk §8.4): said here, never a fake zero.
   */
  note?: string | null;
}

export function GetCreatorCreationResponseDataSalesFromJSON(json: any): GetCreatorCreationResponseDataSales {
  return GetCreatorCreationResponseDataSalesFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseDataSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'earnings': ((json['earnings'] as Array<any>).map(ListCreatorCreationsItemEarningsFromJSON)),
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function GetCreatorCreationResponseDataSalesToJSON(value?: GetCreatorCreationResponseDataSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'earnings': ((value.earnings as Array<any>).map(ListCreatorCreationsItemEarningsToJSON)),
    'note': value.note,
  };
}

