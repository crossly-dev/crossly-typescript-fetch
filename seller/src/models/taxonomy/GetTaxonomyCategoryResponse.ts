import { exists, mapValues } from '../../runtime.ts';
import {
  GetTaxonomyCategoryChildrenResponseChildren,
  GetTaxonomyCategoryChildrenResponseChildrenFromJSON,
  GetTaxonomyCategoryChildrenResponseChildrenFromJSONTyped,
  GetTaxonomyCategoryChildrenResponseChildrenToJSON,
} from './GetTaxonomyCategoryChildrenResponseChildren.ts';

export interface GetTaxonomyCategoryResponse {
  categories: Array<GetTaxonomyCategoryChildrenResponseChildren>;
}

export function GetTaxonomyCategoryResponseFromJSON(json: any): GetTaxonomyCategoryResponse {
  return GetTaxonomyCategoryResponseFromJSONTyped(json, false);
}

export function GetTaxonomyCategoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyCategoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'categories': ((json['categories'] as Array<any>).map(GetTaxonomyCategoryChildrenResponseChildrenFromJSON)),
  };
}

export function GetTaxonomyCategoryResponseToJSON(value?: GetTaxonomyCategoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'categories': ((value.categories as Array<any>).map(GetTaxonomyCategoryChildrenResponseChildrenToJSON)),
  };
}

