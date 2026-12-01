import { exists, mapValues } from '../../runtime.ts';
export interface GetWholesaleOverviewResponseDataProfileShipsFrom {
  postalCode: string;
  country: string;
  city?: string | null;
  region?: string | null;
  validatedAt?: string | null;
}

export function GetWholesaleOverviewResponseDataProfileShipsFromFromJSON(json: any): GetWholesaleOverviewResponseDataProfileShipsFrom {
  return GetWholesaleOverviewResponseDataProfileShipsFromFromJSONTyped(json, false);
}

export function GetWholesaleOverviewResponseDataProfileShipsFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseDataProfileShipsFrom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'postalCode': json['postalCode'],
    'country': json['country'],
    'city': !exists(json, 'city') ? undefined : json['city'],
    'region': !exists(json, 'region') ? undefined : json['region'],
    'validatedAt': !exists(json, 'validatedAt') ? undefined : json['validatedAt'],
  };
}

export function GetWholesaleOverviewResponseDataProfileShipsFromToJSON(value?: GetWholesaleOverviewResponseDataProfileShipsFrom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'postalCode': value.postalCode,
    'country': value.country,
    'city': value.city,
    'region': value.region,
    'validatedAt': value.validatedAt,
  };
}

