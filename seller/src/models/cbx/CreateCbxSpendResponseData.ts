import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSpendResponseData {
  spendId: string;
  duplicate: boolean;
  baseUnitsSpent: string;
  skimTotalBaseUnits: string;
  skimEventsBaseUnits: string;
  skimPlatformBaseUnits: string;
  skimCappedByOrderFee: boolean;
  centsPerToken: number;
}

export function CreateCbxSpendResponseDataFromJSON(json: any): CreateCbxSpendResponseData {
  return CreateCbxSpendResponseDataFromJSONTyped(json, false);
}

export function CreateCbxSpendResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSpendResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spendId': json['spendId'],
    'duplicate': json['duplicate'],
    'baseUnitsSpent': json['baseUnitsSpent'],
    'skimTotalBaseUnits': json['skimTotalBaseUnits'],
    'skimEventsBaseUnits': json['skimEventsBaseUnits'],
    'skimPlatformBaseUnits': json['skimPlatformBaseUnits'],
    'skimCappedByOrderFee': json['skimCappedByOrderFee'],
    'centsPerToken': json['centsPerToken'],
  };
}

export function CreateCbxSpendResponseDataToJSON(value?: CreateCbxSpendResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spendId': value.spendId,
    'duplicate': value.duplicate,
    'baseUnitsSpent': value.baseUnitsSpent,
    'skimTotalBaseUnits': value.skimTotalBaseUnits,
    'skimEventsBaseUnits': value.skimEventsBaseUnits,
    'skimPlatformBaseUnits': value.skimPlatformBaseUnits,
    'skimCappedByOrderFee': value.skimCappedByOrderFee,
    'centsPerToken': value.centsPerToken,
  };
}

