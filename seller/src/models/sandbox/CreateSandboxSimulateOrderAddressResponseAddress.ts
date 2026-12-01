import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateOrderAddressResponseAddress {
  name: string;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string | null;
}

export function CreateSandboxSimulateOrderAddressResponseAddressFromJSON(json: any): CreateSandboxSimulateOrderAddressResponseAddress {
  return CreateSandboxSimulateOrderAddressResponseAddressFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderAddressResponseAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderAddressResponseAddress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'line1': json['line1'],
    'line2': !exists(json, 'line2') ? undefined : json['line2'],
    'city': json['city'],
    'state': json['state'],
    'zip': json['zip'],
    'country': json['country'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
  };
}

export function CreateSandboxSimulateOrderAddressResponseAddressToJSON(value?: CreateSandboxSimulateOrderAddressResponseAddress | null): any {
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
    'state': value.state,
    'zip': value.zip,
    'country': value.country,
    'phone': value.phone,
  };
}

