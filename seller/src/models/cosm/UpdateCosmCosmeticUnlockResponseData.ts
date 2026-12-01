import { exists, mapValues } from '../../runtime.ts';
export interface UpdateCosmCosmeticUnlockResponseData {
  unlocksKey: any | null;
  unlocksValue: any | null;
}

export function UpdateCosmCosmeticUnlockResponseDataFromJSON(json: any): UpdateCosmCosmeticUnlockResponseData {
  return UpdateCosmCosmeticUnlockResponseDataFromJSONTyped(json, false);
}

export function UpdateCosmCosmeticUnlockResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmCosmeticUnlockResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unlocksKey': json['unlocksKey'],
    'unlocksValue': json['unlocksValue'],
  };
}

export function UpdateCosmCosmeticUnlockResponseDataToJSON(value?: UpdateCosmCosmeticUnlockResponseData | null): any {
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

