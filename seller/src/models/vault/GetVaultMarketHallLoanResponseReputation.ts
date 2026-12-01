import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHallLoanResponseReputation {
  exhibitionsFinished: number;
  pointsEach: number;
}

export function GetVaultMarketHallLoanResponseReputationFromJSON(json: any): GetVaultMarketHallLoanResponseReputation {
  return GetVaultMarketHallLoanResponseReputationFromJSONTyped(json, false);
}

export function GetVaultMarketHallLoanResponseReputationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponseReputation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibitionsFinished': json['exhibitionsFinished'],
    'pointsEach': json['pointsEach'],
  };
}

export function GetVaultMarketHallLoanResponseReputationToJSON(value?: GetVaultMarketHallLoanResponseReputation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exhibitionsFinished': value.exhibitionsFinished,
    'pointsEach': value.pointsEach,
  };
}

