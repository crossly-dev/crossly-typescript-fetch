import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSandboxSimulateOrderAddressResponseAddress,
  CreateSandboxSimulateOrderAddressResponseAddressFromJSON,
  CreateSandboxSimulateOrderAddressResponseAddressFromJSONTyped,
  CreateSandboxSimulateOrderAddressResponseAddressToJSON,
} from './CreateSandboxSimulateOrderAddressResponseAddress.ts';

export interface CreateSandboxSimulateOrderAddressResponse {
  address: CreateSandboxSimulateOrderAddressResponseAddress;
}

export function CreateSandboxSimulateOrderAddressResponseFromJSON(json: any): CreateSandboxSimulateOrderAddressResponse {
  return CreateSandboxSimulateOrderAddressResponseFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderAddressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderAddressResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'address': CreateSandboxSimulateOrderAddressResponseAddressFromJSON(json['address']),
  };
}

export function CreateSandboxSimulateOrderAddressResponseToJSON(value?: CreateSandboxSimulateOrderAddressResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'address': CreateSandboxSimulateOrderAddressResponseAddressToJSON(value.address),
  };
}

