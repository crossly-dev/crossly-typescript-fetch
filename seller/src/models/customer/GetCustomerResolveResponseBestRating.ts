import { exists, mapValues } from '../../runtime.ts';
export interface GetCustomerResolveResponseBestRating {
  value: number;
  count?: number | null;
  platform: string;
}

export function GetCustomerResolveResponseBestRatingFromJSON(json: any): GetCustomerResolveResponseBestRating {
  return GetCustomerResolveResponseBestRatingFromJSONTyped(json, false);
}

export function GetCustomerResolveResponseBestRatingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseBestRating {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'count': !exists(json, 'count') ? undefined : json['count'],
    'platform': json['platform'],
  };
}

export function GetCustomerResolveResponseBestRatingToJSON(value?: GetCustomerResolveResponseBestRating | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'count': value.count,
    'platform': value.platform,
  };
}

