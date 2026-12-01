import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CreatorResponseSalesByMarketplace,
  GetWeb3CreatorResponseSalesByMarketplaceFromJSON,
  GetWeb3CreatorResponseSalesByMarketplaceFromJSONTyped,
  GetWeb3CreatorResponseSalesByMarketplaceToJSON,
} from './GetWeb3CreatorResponseSalesByMarketplace.ts';

export interface GetWeb3CreatorResponseSales {
  count: number;
  volumeWei: string;
  byMarketplace: Array<GetWeb3CreatorResponseSalesByMarketplace>;
}

export function GetWeb3CreatorResponseSalesFromJSON(json: any): GetWeb3CreatorResponseSales {
  return GetWeb3CreatorResponseSalesFromJSONTyped(json, false);
}

export function GetWeb3CreatorResponseSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CreatorResponseSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'volumeWei': json['volumeWei'],
    'byMarketplace': ((json['byMarketplace'] as Array<any>).map(GetWeb3CreatorResponseSalesByMarketplaceFromJSON)),
  };
}

export function GetWeb3CreatorResponseSalesToJSON(value?: GetWeb3CreatorResponseSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'volumeWei': value.volumeWei,
    'byMarketplace': ((value.byMarketplace as Array<any>).map(GetWeb3CreatorResponseSalesByMarketplaceToJSON)),
  };
}

