import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3Phygital2ResponseLinkedShipTo {
  name: string;
  line1: string;
  line2?: string | null;
  city: string;
  region?: string | null;
  postalCode: string;
  country: string;
  phone?: string | null;
}

export function GetWeb3Phygital2ResponseLinkedShipToFromJSON(json: any): GetWeb3Phygital2ResponseLinkedShipTo {
  return GetWeb3Phygital2ResponseLinkedShipToFromJSONTyped(json, false);
}

export function GetWeb3Phygital2ResponseLinkedShipToFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3Phygital2ResponseLinkedShipTo {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'line1': json['line1'],
    'line2': !exists(json, 'line2') ? undefined : json['line2'],
    'city': json['city'],
    'region': !exists(json, 'region') ? undefined : json['region'],
    'postalCode': json['postalCode'],
    'country': json['country'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
  };
}

export function GetWeb3Phygital2ResponseLinkedShipToToJSON(value?: GetWeb3Phygital2ResponseLinkedShipTo | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'line1': value.line1,
    'line2': value.line2,
    'city': value.city,
    'region': value.region,
    'postalCode': value.postalCode,
    'country': value.country,
    'phone': value.phone,
  };
}

