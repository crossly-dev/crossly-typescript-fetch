import { exists, mapValues } from '../../runtime.ts';
export interface UpdateCosmCosmeticUnlockRequest {
  /**
   * Both or neither. A key alone would claim every value of that key.
   */
  unlocksKey: string | null;
  unlocksValue: string | null;
}

export function UpdateCosmCosmeticUnlockRequestFromJSON(json: any): UpdateCosmCosmeticUnlockRequest {
  return UpdateCosmCosmeticUnlockRequestFromJSONTyped(json, false);
}

export function UpdateCosmCosmeticUnlockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmCosmeticUnlockRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unlocksKey': json['unlocksKey'],
    'unlocksValue': json['unlocksValue'],
  };
}

export function UpdateCosmCosmeticUnlockRequestToJSON(value?: UpdateCosmCosmeticUnlockRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unlocksKey': value.unlocksKey,
    'unlocksValue': value.unlocksValue,
  };
}

