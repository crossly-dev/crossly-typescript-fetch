import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSandboxSimulateOrderAddressRequestAddress,
  CreateSandboxSimulateOrderAddressRequestAddressFromJSON,
  CreateSandboxSimulateOrderAddressRequestAddressFromJSONTyped,
  CreateSandboxSimulateOrderAddressRequestAddressToJSON,
} from './CreateSandboxSimulateOrderAddressRequestAddress.ts';

export interface CreateSandboxSimulateOrderRequestBuyer {
  username?: string;
  email?: string;
  address?: CreateSandboxSimulateOrderAddressRequestAddress;
}

export function CreateSandboxSimulateOrderRequestBuyerFromJSON(json: any): CreateSandboxSimulateOrderRequestBuyer {
  return CreateSandboxSimulateOrderRequestBuyerFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderRequestBuyerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderRequestBuyer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': !exists(json, 'username') ? undefined : json['username'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'address': !exists(json, 'address') ? undefined : CreateSandboxSimulateOrderAddressRequestAddressFromJSON(json['address']),
  };
}

export function CreateSandboxSimulateOrderRequestBuyerToJSON(value?: CreateSandboxSimulateOrderRequestBuyer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'email': value.email,
    'address': CreateSandboxSimulateOrderAddressRequestAddressToJSON(value.address),
  };
}

