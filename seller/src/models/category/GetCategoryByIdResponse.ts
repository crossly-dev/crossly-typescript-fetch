import { exists, mapValues } from '../../runtime.ts';
export interface GetCategoryByIdResponse {
  id: string;
  /**
   * Root-first, ' > '-joined.
   */
  path: string;
  label: string;
  breadcrumb: Array<string>;
  marketplaces: { [key: string]: any; };
}

export function GetCategoryByIdResponseFromJSON(json: any): GetCategoryByIdResponse {
  return GetCategoryByIdResponseFromJSONTyped(json, false);
}

export function GetCategoryByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCategoryByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'path': json['path'],
    'label': json['label'],
    'breadcrumb': json['breadcrumb'],
    'marketplaces': json['marketplaces'],
  };
}

export function GetCategoryByIdResponseToJSON(value?: GetCategoryByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'path': value.path,
    'label': value.label,
    'breadcrumb': value.breadcrumb,
    'marketplaces': value.marketplaces,
  };
}

