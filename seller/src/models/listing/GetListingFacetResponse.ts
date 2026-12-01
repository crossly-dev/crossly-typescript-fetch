import { exists, mapValues } from '../../runtime.ts';
export interface GetListingFacetResponse {
  brands: Array<string>;
  categories: Array<string>;
}

export function GetListingFacetResponseFromJSON(json: any): GetListingFacetResponse {
  return GetListingFacetResponseFromJSONTyped(json, false);
}

export function GetListingFacetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingFacetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brands': json['brands'],
    'categories': json['categories'],
  };
}

export function GetListingFacetResponseToJSON(value?: GetListingFacetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brands': value.brands,
    'categories': value.categories,
  };
}

