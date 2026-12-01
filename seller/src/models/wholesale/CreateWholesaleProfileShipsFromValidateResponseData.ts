import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleProfileShipsFromValidateResponseData {
  postalCode: string;
  country: string;
  city?: string | null;
  region?: string | null;
  validatedAt?: string | null;
}

export function CreateWholesaleProfileShipsFromValidateResponseDataFromJSON(json: any): CreateWholesaleProfileShipsFromValidateResponseData {
  return CreateWholesaleProfileShipsFromValidateResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleProfileShipsFromValidateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleProfileShipsFromValidateResponseData {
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

export function CreateWholesaleProfileShipsFromValidateResponseDataToJSON(value?: CreateWholesaleProfileShipsFromValidateResponseData | null): any {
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

