import { exists, mapValues } from '../../runtime.ts';
export interface GetCustomerResponseContactAddress {
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
  country?: string | null;
}

export function GetCustomerResponseContactAddressFromJSON(json: any): GetCustomerResponseContactAddress {
  return GetCustomerResponseContactAddressFromJSONTyped(json, false);
}

export function GetCustomerResponseContactAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseContactAddress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line1': !exists(json, 'line1') ? undefined : json['line1'],
    'line2': !exists(json, 'line2') ? undefined : json['line2'],
    'city': !exists(json, 'city') ? undefined : json['city'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'zip': !exists(json, 'zip') ? undefined : json['zip'],
    'country': !exists(json, 'country') ? undefined : json['country'],
  };
}

export function GetCustomerResponseContactAddressToJSON(value?: GetCustomerResponseContactAddress | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line1': value.line1,
    'line2': value.line2,
    'city': value.city,
    'state': value.state,
    'zip': value.zip,
    'country': value.country,
  };
}

