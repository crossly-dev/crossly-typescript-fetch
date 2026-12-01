import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPickupRequestAddress {
  street1: string;
  city: string;
  state: string;
  zip: string;
  country?: string;
}

export function CreateOrderPickupRequestAddressFromJSON(json: any): CreateOrderPickupRequestAddress {
  return CreateOrderPickupRequestAddressFromJSONTyped(json, false);
}

export function CreateOrderPickupRequestAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupRequestAddress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'street1': json['street1'],
    'city': json['city'],
    'state': json['state'],
    'zip': json['zip'],
    'country': !exists(json, 'country') ? undefined : json['country'],
  };
}

export function CreateOrderPickupRequestAddressToJSON(value?: CreateOrderPickupRequestAddress | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'street1': value.street1,
    'city': value.city,
    'state': value.state,
    'zip': value.zip,
    'country': value.country,
  };
}

