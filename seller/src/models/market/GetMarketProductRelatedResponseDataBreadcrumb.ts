import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketProductRelatedResponseDataBreadcrumb {
  name: string;
  path: string;
}

export function GetMarketProductRelatedResponseDataBreadcrumbFromJSON(json: any): GetMarketProductRelatedResponseDataBreadcrumb {
  return GetMarketProductRelatedResponseDataBreadcrumbFromJSONTyped(json, false);
}

export function GetMarketProductRelatedResponseDataBreadcrumbFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponseDataBreadcrumb {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'path': json['path'],
  };
}

export function GetMarketProductRelatedResponseDataBreadcrumbToJSON(value?: GetMarketProductRelatedResponseDataBreadcrumb | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'path': value.path,
  };
}

