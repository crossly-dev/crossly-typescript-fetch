import { exists, mapValues } from '../../runtime.ts';
import {
  GetCustomerResponseContactAddress,
  GetCustomerResponseContactAddressFromJSON,
  GetCustomerResponseContactAddressFromJSONTyped,
  GetCustomerResponseContactAddressToJSON,
} from './GetCustomerResponseContactAddress.ts';

export interface GetCustomerResponseContact {
  email?: string | null;
  name?: string | null;
  phone?: string | null;
  address?: GetCustomerResponseContactAddress | null;
  /**
   * Where the address came from, so the UI can say.
   */
  addressPlatform?: string | null;
}

export function GetCustomerResponseContactFromJSON(json: any): GetCustomerResponseContact {
  return GetCustomerResponseContactFromJSONTyped(json, false);
}

export function GetCustomerResponseContactFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseContact {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'email': !exists(json, 'email') ? undefined : json['email'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
    'address': !exists(json, 'address') ? undefined : GetCustomerResponseContactAddressFromJSON(json['address']),
    'addressPlatform': !exists(json, 'addressPlatform') ? undefined : json['addressPlatform'],
  };
}

export function GetCustomerResponseContactToJSON(value?: GetCustomerResponseContact | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'email': value.email,
    'name': value.name,
    'phone': value.phone,
    'address': GetCustomerResponseContactAddressToJSON(value.address),
    'addressPlatform': value.addressPlatform,
  };
}

