import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLendingProgrammeResponseRateVsCurve {
  loanId: string;
  bookKey: string;
  aprBps: number;
  curveAprBps: number;
  diffBps: number;
}

export function GetVaultMarketLendingProgrammeResponseRateVsCurveFromJSON(json: any): GetVaultMarketLendingProgrammeResponseRateVsCurve {
  return GetVaultMarketLendingProgrammeResponseRateVsCurveFromJSONTyped(json, false);
}

export function GetVaultMarketLendingProgrammeResponseRateVsCurveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingProgrammeResponseRateVsCurve {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'loanId': json['loanId'],
    'bookKey': json['bookKey'],
    'aprBps': json['aprBps'],
    'curveAprBps': json['curveAprBps'],
    'diffBps': json['diffBps'],
  };
}

export function GetVaultMarketLendingProgrammeResponseRateVsCurveToJSON(value?: GetVaultMarketLendingProgrammeResponseRateVsCurve | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'loanId': value.loanId,
    'bookKey': value.bookKey,
    'aprBps': value.aprBps,
    'curveAprBps': value.curveAprBps,
    'diffBps': value.diffBps,
  };
}

