import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketLongResponseUnits,
  CreateVaultMarketLongResponseUnitsFromJSON,
  CreateVaultMarketLongResponseUnitsFromJSONTyped,
  CreateVaultMarketLongResponseUnitsToJSON,
} from './CreateVaultMarketLongResponseUnits.ts';
import {
  CreateVaultMarketLongResponseWaitsForCall,
  CreateVaultMarketLongResponseWaitsForCallFromJSON,
  CreateVaultMarketLongResponseWaitsForCallFromJSONTyped,
  CreateVaultMarketLongResponseWaitsForCallToJSON,
} from './CreateVaultMarketLongResponseWaitsForCall.ts';

export interface CreateVaultMarketLongResponse {
  positionId: string;
  matched: boolean;
  pending: boolean;
  waitsForCall?: CreateVaultMarketLongResponseWaitsForCall | null;
  units?: CreateVaultMarketLongResponseUnits | null;
}

export function CreateVaultMarketLongResponseFromJSON(json: any): CreateVaultMarketLongResponse {
  return CreateVaultMarketLongResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketLongResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketLongResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'positionId': json['positionId'],
    'matched': json['matched'],
    'pending': json['pending'],
    'waitsForCall': !exists(json, 'waitsForCall') ? undefined : CreateVaultMarketLongResponseWaitsForCallFromJSON(json['waitsForCall']),
    'units': !exists(json, 'units') ? undefined : CreateVaultMarketLongResponseUnitsFromJSON(json['units']),
  };
}

export function CreateVaultMarketLongResponseToJSON(value?: CreateVaultMarketLongResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'positionId': value.positionId,
    'matched': value.matched,
    'pending': value.pending,
    'waitsForCall': CreateVaultMarketLongResponseWaitsForCallToJSON(value.waitsForCall),
    'units': CreateVaultMarketLongResponseUnitsToJSON(value.units),
  };
}

