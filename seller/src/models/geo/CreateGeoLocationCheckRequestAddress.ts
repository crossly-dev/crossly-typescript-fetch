import { exists, mapValues } from '../../runtime.ts';
export interface CreateGeoLocationCheckRequestAddress {
  country: string;
  state?: string | null;
  zip?: string | null;
  street1?: string | null;
  street2?: string | null;
}

export function CreateGeoLocationCheckRequestAddressFromJSON(json: any): CreateGeoLocationCheckRequestAddress {
  return CreateGeoLocationCheckRequestAddressFromJSONTyped(json, false);
}

export function CreateGeoLocationCheckRequestAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckRequestAddress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'country': json['country'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'zip': !exists(json, 'zip') ? undefined : json['zip'],
    'street1': !exists(json, 'street1') ? undefined : json['street1'],
    'street2': !exists(json, 'street2') ? undefined : json['street2'],
  };
}

export function CreateGeoLocationCheckRequestAddressToJSON(value?: CreateGeoLocationCheckRequestAddress | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'country': value.country,
    'state': value.state,
    'zip': value.zip,
    'street1': value.street1,
    'street2': value.street2,
  };
}

