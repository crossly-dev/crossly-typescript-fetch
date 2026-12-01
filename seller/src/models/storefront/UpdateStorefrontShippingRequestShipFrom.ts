import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontShippingRequestShipFrom {
  fullName: string;
  street1: string;
  city: string;
  company?: string | null;
  street2?: string | null;
  state?: string;
  zip?: string;
  /**
   * ISO 3166-1 alpha-2; absent = US.
   */
  country?: string;
  phone?: string | null;
}

export function UpdateStorefrontShippingRequestShipFromFromJSON(json: any): UpdateStorefrontShippingRequestShipFrom {
  return UpdateStorefrontShippingRequestShipFromFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShipFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShipFrom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fullName': json['fullName'],
    'street1': json['street1'],
    'city': json['city'],
    'company': !exists(json, 'company') ? undefined : json['company'],
    'street2': !exists(json, 'street2') ? undefined : json['street2'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'zip': !exists(json, 'zip') ? undefined : json['zip'],
    'country': !exists(json, 'country') ? undefined : json['country'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
  };
}

export function UpdateStorefrontShippingRequestShipFromToJSON(value?: UpdateStorefrontShippingRequestShipFrom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fullName': value.fullName,
    'street1': value.street1,
    'city': value.city,
    'company': value.company,
    'street2': value.street2,
    'state': value.state,
    'zip': value.zip,
    'country': value.country,
    'phone': value.phone,
  };
}

