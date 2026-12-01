import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleCatalogLineSheetResponseDataCatalog,
  GetWholesaleCatalogLineSheetResponseDataCatalogFromJSON,
  GetWholesaleCatalogLineSheetResponseDataCatalogFromJSONTyped,
  GetWholesaleCatalogLineSheetResponseDataCatalogToJSON,
} from './GetWholesaleCatalogLineSheetResponseDataCatalog.ts';
import {
  GetWholesaleCatalogLineSheetResponseDataItems,
  GetWholesaleCatalogLineSheetResponseDataItemsFromJSON,
  GetWholesaleCatalogLineSheetResponseDataItemsFromJSONTyped,
  GetWholesaleCatalogLineSheetResponseDataItemsToJSON,
} from './GetWholesaleCatalogLineSheetResponseDataItems.ts';
import {
  GetWholesaleCatalogLineSheetResponseDataSeller,
  GetWholesaleCatalogLineSheetResponseDataSellerFromJSON,
  GetWholesaleCatalogLineSheetResponseDataSellerFromJSONTyped,
  GetWholesaleCatalogLineSheetResponseDataSellerToJSON,
} from './GetWholesaleCatalogLineSheetResponseDataSeller.ts';

export interface GetWholesaleCatalogLineSheetResponseData {
  catalog: GetWholesaleCatalogLineSheetResponseDataCatalog;
  seller: GetWholesaleCatalogLineSheetResponseDataSeller;
  items: Array<GetWholesaleCatalogLineSheetResponseDataItems>;
  generatedAt: string;
}

export function GetWholesaleCatalogLineSheetResponseDataFromJSON(json: any): GetWholesaleCatalogLineSheetResponseData {
  return GetWholesaleCatalogLineSheetResponseDataFromJSONTyped(json, false);
}

export function GetWholesaleCatalogLineSheetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'catalog': GetWholesaleCatalogLineSheetResponseDataCatalogFromJSON(json['catalog']),
    'seller': GetWholesaleCatalogLineSheetResponseDataSellerFromJSON(json['seller']),
    'items': ((json['items'] as Array<any>).map(GetWholesaleCatalogLineSheetResponseDataItemsFromJSON)),
    'generatedAt': json['generatedAt'],
  };
}

export function GetWholesaleCatalogLineSheetResponseDataToJSON(value?: GetWholesaleCatalogLineSheetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'catalog': GetWholesaleCatalogLineSheetResponseDataCatalogToJSON(value.catalog),
    'seller': GetWholesaleCatalogLineSheetResponseDataSellerToJSON(value.seller),
    'items': ((value.items as Array<any>).map(GetWholesaleCatalogLineSheetResponseDataItemsToJSON)),
    'generatedAt': value.generatedAt,
  };
}

