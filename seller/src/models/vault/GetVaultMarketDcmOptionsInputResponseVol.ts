import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDcmOptionsInputResponseVol {
  volBps?: number | null;
  basis?: GetVaultMarketDcmOptionsInputResponseVolBasisEnum;
  annualisedVolBps?: number | null;
  desmoothedVolBps?: number | null;
  desmoothingPhi?: number | null;
  n: number;
  insufficient: boolean;
  reason?: string | null;
  firstWeek?: string | null;
  lastWeek?: string | null;
}

export enum GetVaultMarketDcmOptionsInputResponseVolBasisEnum {
  Raw = 'raw',
  Desmoothed = 'desmoothed'
}

export function GetVaultMarketDcmOptionsInputResponseVolFromJSON(json: any): GetVaultMarketDcmOptionsInputResponseVol {
  return GetVaultMarketDcmOptionsInputResponseVolFromJSONTyped(json, false);
}

export function GetVaultMarketDcmOptionsInputResponseVolFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponseVol {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'volBps': !exists(json, 'volBps') ? undefined : json['volBps'],
    'basis': !exists(json, 'basis') ? undefined : json['basis'],
    'annualisedVolBps': !exists(json, 'annualisedVolBps') ? undefined : json['annualisedVolBps'],
    'desmoothedVolBps': !exists(json, 'desmoothedVolBps') ? undefined : json['desmoothedVolBps'],
    'desmoothingPhi': !exists(json, 'desmoothingPhi') ? undefined : json['desmoothingPhi'],
    'n': json['n'],
    'insufficient': json['insufficient'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'firstWeek': !exists(json, 'firstWeek') ? undefined : json['firstWeek'],
    'lastWeek': !exists(json, 'lastWeek') ? undefined : json['lastWeek'],
  };
}

export function GetVaultMarketDcmOptionsInputResponseVolToJSON(value?: GetVaultMarketDcmOptionsInputResponseVol | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'volBps': value.volBps,
    'basis': value.basis,
    'annualisedVolBps': value.annualisedVolBps,
    'desmoothedVolBps': value.desmoothedVolBps,
    'desmoothingPhi': value.desmoothingPhi,
    'n': value.n,
    'insufficient': value.insufficient,
    'reason': value.reason,
    'firstWeek': value.firstWeek,
    'lastWeek': value.lastWeek,
  };
}

