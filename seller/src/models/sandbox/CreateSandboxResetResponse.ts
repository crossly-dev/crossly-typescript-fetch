import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSandboxResetResponseSeed,
  CreateSandboxResetResponseSeedFromJSON,
  CreateSandboxResetResponseSeedFromJSONTyped,
  CreateSandboxResetResponseSeedToJSON,
} from './CreateSandboxResetResponseSeed.ts';
import {
  CreateSandboxResetResponseSeller,
  CreateSandboxResetResponseSellerFromJSON,
  CreateSandboxResetResponseSellerFromJSONTyped,
  CreateSandboxResetResponseSellerToJSON,
} from './CreateSandboxResetResponseSeller.ts';

export interface CreateSandboxResetResponse {
  seller: CreateSandboxResetResponseSeller;
  seed: CreateSandboxResetResponseSeed;
}

export function CreateSandboxResetResponseFromJSON(json: any): CreateSandboxResetResponse {
  return CreateSandboxResetResponseFromJSONTyped(json, false);
}

export function CreateSandboxResetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxResetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seller': CreateSandboxResetResponseSellerFromJSON(json['seller']),
    'seed': CreateSandboxResetResponseSeedFromJSON(json['seed']),
  };
}

export function CreateSandboxResetResponseToJSON(value?: CreateSandboxResetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seller': CreateSandboxResetResponseSellerToJSON(value.seller),
    'seed': CreateSandboxResetResponseSeedToJSON(value.seed),
  };
}

