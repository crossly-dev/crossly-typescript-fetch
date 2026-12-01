import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerChainUnlockResponseData {
  unlockId: string;
  charged: boolean;
  feeBaseUnits: string;
}

export function CreateCosmDesignerChainUnlockResponseDataFromJSON(json: any): CreateCosmDesignerChainUnlockResponseData {
  return CreateCosmDesignerChainUnlockResponseDataFromJSONTyped(json, false);
}

export function CreateCosmDesignerChainUnlockResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainUnlockResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unlockId': json['unlockId'],
    'charged': json['charged'],
    'feeBaseUnits': json['feeBaseUnits'],
  };
}

export function CreateCosmDesignerChainUnlockResponseDataToJSON(value?: CreateCosmDesignerChainUnlockResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unlockId': value.unlockId,
    'charged': value.charged,
    'feeBaseUnits': value.feeBaseUnits,
  };
}

