import { exists, mapValues } from '../../runtime.ts';
/**
 * The default ship-from address, or null. Its country decides what counts as domestic.
 */
export interface GetStorefrontShippingResponseDataShipFrom {
  fullName: string;
  company?: string | null;
  street1: string;
  street2?: string | null;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string | null;
}

export function GetStorefrontShippingResponseDataShipFromFromJSON(json: any): GetStorefrontShippingResponseDataShipFrom {
  return GetStorefrontShippingResponseDataShipFromFromJSONTyped(json, false);
}

export function GetStorefrontShippingResponseDataShipFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontShippingResponseDataShipFrom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fullName': json['fullName'],
    'company': !exists(json, 'company') ? undefined : json['company'],
    'street1': json['street1'],
    'street2': !exists(json, 'street2') ? undefined : json['street2'],
    'city': json['city'],
    'state': json['state'],
    'zip': json['zip'],
    'country': json['country'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
  };
}

export function GetStorefrontShippingResponseDataShipFromToJSON(value?: GetStorefrontShippingResponseDataShipFrom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fullName': value.fullName,
    'company': value.company,
    'street1': value.street1,
    'street2': value.street2,
    'city': value.city,
    'state': value.state,
    'zip': value.zip,
    'country': value.country,
    'phone': value.phone,
  };
}

