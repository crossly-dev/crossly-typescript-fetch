import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3PhygitalRedeemRequestShipTo {
  name: string;
  line1: string;
  city: string;
  postalCode: string;
  country: string;
  line2?: string | null;
  region?: string | null;
  phone?: string | null;
}

export function CreateWeb3PhygitalRedeemRequestShipToFromJSON(json: any): CreateWeb3PhygitalRedeemRequestShipTo {
  return CreateWeb3PhygitalRedeemRequestShipToFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalRedeemRequestShipToFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalRedeemRequestShipTo {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'line1': json['line1'],
    'city': json['city'],
    'postalCode': json['postalCode'],
    'country': json['country'],
    'line2': !exists(json, 'line2') ? undefined : json['line2'],
    'region': !exists(json, 'region') ? undefined : json['region'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
  };
}

export function CreateWeb3PhygitalRedeemRequestShipToToJSON(value?: CreateWeb3PhygitalRedeemRequestShipTo | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'line1': value.line1,
    'city': value.city,
    'postalCode': value.postalCode,
    'country': value.country,
    'line2': value.line2,
    'region': value.region,
    'phone': value.phone,
  };
}

