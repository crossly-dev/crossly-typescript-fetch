import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleProfileShipsFromValidateRequest {
  postalCode: string;
  country: string;
  city?: string | null;
  region?: string | null;
}

export function CreateWholesaleProfileShipsFromValidateRequestFromJSON(json: any): CreateWholesaleProfileShipsFromValidateRequest {
  return CreateWholesaleProfileShipsFromValidateRequestFromJSONTyped(json, false);
}

export function CreateWholesaleProfileShipsFromValidateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleProfileShipsFromValidateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'postalCode': json['postalCode'],
    'country': json['country'],
    'city': !exists(json, 'city') ? undefined : json['city'],
    'region': !exists(json, 'region') ? undefined : json['region'],
  };
}

export function CreateWholesaleProfileShipsFromValidateRequestToJSON(value?: CreateWholesaleProfileShipsFromValidateRequest | null): any {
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
  };
}

