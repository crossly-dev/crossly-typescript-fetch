import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketGradingSignalResponseGraded {
  bookKey: string;
}

export function GetVaultMarketGradingSignalResponseGradedFromJSON(json: any): GetVaultMarketGradingSignalResponseGraded {
  return GetVaultMarketGradingSignalResponseGradedFromJSONTyped(json, false);
}

export function GetVaultMarketGradingSignalResponseGradedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingSignalResponseGraded {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
  };
}

export function GetVaultMarketGradingSignalResponseGradedToJSON(value?: GetVaultMarketGradingSignalResponseGraded | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
  };
}

