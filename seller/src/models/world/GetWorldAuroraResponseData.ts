import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAuroraResponseDataFamilies,
  GetWorldAuroraResponseDataFamiliesFromJSON,
  GetWorldAuroraResponseDataFamiliesFromJSONTyped,
  GetWorldAuroraResponseDataFamiliesToJSON,
} from './GetWorldAuroraResponseDataFamilies.ts';
import {
  GetWorldAuroraResponseDataSales,
  GetWorldAuroraResponseDataSalesFromJSON,
  GetWorldAuroraResponseDataSalesFromJSONTyped,
  GetWorldAuroraResponseDataSalesToJSON,
} from './GetWorldAuroraResponseDataSales.ts';

export interface GetWorldAuroraResponseData {
  windowDays: number;
  /**
   * Sales in the window (may be more than `sales`, which is capped).
   */
  total: number;
  /**
   * Per family, over the whole window.
   */
  families: Array<GetWorldAuroraResponseDataFamilies>;
  /**
   * Newest first, at most AURORA_MAX_RIBBONS.
   */
  sales: Array<GetWorldAuroraResponseDataSales>;
  updatedAt: string;
}

export function GetWorldAuroraResponseDataFromJSON(json: any): GetWorldAuroraResponseData {
  return GetWorldAuroraResponseDataFromJSONTyped(json, false);
}

export function GetWorldAuroraResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAuroraResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'windowDays': json['windowDays'],
    'total': json['total'],
    'families': ((json['families'] as Array<any>).map(GetWorldAuroraResponseDataFamiliesFromJSON)),
    'sales': ((json['sales'] as Array<any>).map(GetWorldAuroraResponseDataSalesFromJSON)),
    'updatedAt': json['updatedAt'],
  };
}

export function GetWorldAuroraResponseDataToJSON(value?: GetWorldAuroraResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'windowDays': value.windowDays,
    'total': value.total,
    'families': ((value.families as Array<any>).map(GetWorldAuroraResponseDataFamiliesToJSON)),
    'sales': ((value.sales as Array<any>).map(GetWorldAuroraResponseDataSalesToJSON)),
    'updatedAt': value.updatedAt,
  };
}

