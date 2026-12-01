import { exists, mapValues } from '../../runtime.ts';
import {
  GetSandboxResponseSeller,
  GetSandboxResponseSellerFromJSON,
  GetSandboxResponseSellerFromJSONTyped,
  GetSandboxResponseSellerToJSON,
} from './GetSandboxResponseSeller.ts';
import {
  GetSandboxResponseSimulate,
  GetSandboxResponseSimulateFromJSON,
  GetSandboxResponseSimulateFromJSONTyped,
  GetSandboxResponseSimulateToJSON,
} from './GetSandboxResponseSimulate.ts';

export interface GetSandboxResponse {
  environment: string;
  seller: GetSandboxResponseSeller;
  channels: Array<string>;
  simulate: GetSandboxResponseSimulate;
  ttlDays: number;
}

export function GetSandboxResponseFromJSON(json: any): GetSandboxResponse {
  return GetSandboxResponseFromJSONTyped(json, false);
}

export function GetSandboxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSandboxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'environment': json['environment'],
    'seller': GetSandboxResponseSellerFromJSON(json['seller']),
    'channels': json['channels'],
    'simulate': GetSandboxResponseSimulateFromJSON(json['simulate']),
    'ttlDays': json['ttlDays'],
  };
}

export function GetSandboxResponseToJSON(value?: GetSandboxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'environment': value.environment,
    'seller': GetSandboxResponseSellerToJSON(value.seller),
    'channels': value.channels,
    'simulate': GetSandboxResponseSimulateToJSON(value.simulate),
    'ttlDays': value.ttlDays,
  };
}

