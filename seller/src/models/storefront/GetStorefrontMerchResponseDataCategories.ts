import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontMerchResponseDataCategories {
  main: string;
  sub?: string | null;
  count: number;
}

export function GetStorefrontMerchResponseDataCategoriesFromJSON(json: any): GetStorefrontMerchResponseDataCategories {
  return GetStorefrontMerchResponseDataCategoriesFromJSONTyped(json, false);
}

export function GetStorefrontMerchResponseDataCategoriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponseDataCategories {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'main': json['main'],
    'sub': !exists(json, 'sub') ? undefined : json['sub'],
    'count': json['count'],
  };
}

export function GetStorefrontMerchResponseDataCategoriesToJSON(value?: GetStorefrontMerchResponseDataCategories | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'main': value.main,
    'sub': value.sub,
    'count': value.count,
  };
}

