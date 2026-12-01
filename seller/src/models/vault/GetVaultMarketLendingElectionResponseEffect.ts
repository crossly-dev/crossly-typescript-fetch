import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLendingElectionResponseEffect {
  returnInKind: string;
  allowTerm: string;
}

export function GetVaultMarketLendingElectionResponseEffectFromJSON(json: any): GetVaultMarketLendingElectionResponseEffect {
  return GetVaultMarketLendingElectionResponseEffectFromJSONTyped(json, false);
}

export function GetVaultMarketLendingElectionResponseEffectFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingElectionResponseEffect {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnInKind': json['returnInKind'],
    'allowTerm': json['allowTerm'],
  };
}

export function GetVaultMarketLendingElectionResponseEffectToJSON(value?: GetVaultMarketLendingElectionResponseEffect | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'returnInKind': value.returnInKind,
    'allowTerm': value.allowTerm,
  };
}

