import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateOrderAddressRequestAddress {
  name: string;
  line1: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  line2?: string;
  phone?: string;
}

export function CreateSandboxSimulateOrderAddressRequestAddressFromJSON(json: any): CreateSandboxSimulateOrderAddressRequestAddress {
  return CreateSandboxSimulateOrderAddressRequestAddressFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderAddressRequestAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderAddressRequestAddress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'line1': json['line1'],
    'city': json['city'],
    'state': json['state'],
    'zip': json['zip'],
    'country': json['country'],
    'line2': !exists(json, 'line2') ? undefined : json['line2'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
  };
}

export function CreateSandboxSimulateOrderAddressRequestAddressToJSON(value?: CreateSandboxSimulateOrderAddressRequestAddress | null): any {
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
    'state': value.state,
    'zip': value.zip,
    'country': value.country,
    'line2': value.line2,
    'phone': value.phone,
  };
}

