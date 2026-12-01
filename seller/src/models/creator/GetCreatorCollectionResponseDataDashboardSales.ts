import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataDashboardSales {
  count: number;
  volumeWei: string;
  byMarketplace: Array<{ [key: string]: any; }>;
}

export function GetCreatorCollectionResponseDataDashboardSalesFromJSON(json: any): GetCreatorCollectionResponseDataDashboardSales {
  return GetCreatorCollectionResponseDataDashboardSalesFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataDashboardSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataDashboardSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'volumeWei': json['volumeWei'],
    'byMarketplace': json['byMarketplace'],
  };
}

export function GetCreatorCollectionResponseDataDashboardSalesToJSON(value?: GetCreatorCollectionResponseDataDashboardSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'volumeWei': value.volumeWei,
    'byMarketplace': value.byMarketplace,
  };
}

