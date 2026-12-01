import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionAccountResponsePractice {
  open: boolean;
  label: string;
}

export function GetVaultMarketPredictionAccountResponsePracticeFromJSON(json: any): GetVaultMarketPredictionAccountResponsePractice {
  return GetVaultMarketPredictionAccountResponsePracticeFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionAccountResponsePracticeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionAccountResponsePractice {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'open': json['open'],
    'label': json['label'],
  };
}

export function GetVaultMarketPredictionAccountResponsePracticeToJSON(value?: GetVaultMarketPredictionAccountResponsePractice | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'open': value.open,
    'label': value.label,
  };
}

