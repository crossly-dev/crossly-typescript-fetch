import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSandboxSimulateOrderAddressRequestAddress,
  CreateSandboxSimulateOrderAddressRequestAddressFromJSON,
  CreateSandboxSimulateOrderAddressRequestAddressFromJSONTyped,
  CreateSandboxSimulateOrderAddressRequestAddressToJSON,
} from './CreateSandboxSimulateOrderAddressRequestAddress.ts';

export interface CreateSandboxSimulateOrderAddressRequest {
  orderId: string;
  address?: CreateSandboxSimulateOrderAddressRequestAddress;
}

export function CreateSandboxSimulateOrderAddressRequestFromJSON(json: any): CreateSandboxSimulateOrderAddressRequest {
  return CreateSandboxSimulateOrderAddressRequestFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderAddressRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderAddressRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'address': !exists(json, 'address') ? undefined : CreateSandboxSimulateOrderAddressRequestAddressFromJSON(json['address']),
  };
}

export function CreateSandboxSimulateOrderAddressRequestToJSON(value?: CreateSandboxSimulateOrderAddressRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'address': CreateSandboxSimulateOrderAddressRequestAddressToJSON(value.address),
  };
}

