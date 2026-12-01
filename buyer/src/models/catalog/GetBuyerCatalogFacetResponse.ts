import { exists, mapValues } from '../../runtime.ts';
import {
  ValueCount,
  ValueCountFromJSON,
  ValueCountFromJSONTyped,
  ValueCountToJSON,
} from '../common/ValueCount.ts';

export interface GetBuyerCatalogFacetResponse {
  brands: Array<ValueCount>;
  conditions: Array<ValueCount>;
  categories: Array<ValueCount>;
}

export function GetBuyerCatalogFacetResponseFromJSON(json: any): GetBuyerCatalogFacetResponse {
  return GetBuyerCatalogFacetResponseFromJSONTyped(json, false);
}

export function GetBuyerCatalogFacetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogFacetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brands': ((json['brands'] as Array<any>).map(ValueCountFromJSON)),
    'conditions': ((json['conditions'] as Array<any>).map(ValueCountFromJSON)),
    'categories': ((json['categories'] as Array<any>).map(ValueCountFromJSON)),
  };
}

export function GetBuyerCatalogFacetResponseToJSON(value?: GetBuyerCatalogFacetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brands': ((value.brands as Array<any>).map(ValueCountToJSON)),
    'conditions': ((value.conditions as Array<any>).map(ValueCountToJSON)),
    'categories': ((value.categories as Array<any>).map(ValueCountToJSON)),
  };
}

