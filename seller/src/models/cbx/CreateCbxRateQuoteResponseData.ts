import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxRateQuoteResponseData {
  rateBps: number;
  cents: number;
  maturationDays: number;
  source: CreateCbxRateQuoteResponseDataSourceEnum;
  tierSlug?: string | null;
  boostName?: string | null;
  stakeBoostBps: number;
  clamped: boolean;
}

export enum CreateCbxRateQuoteResponseDataSourceEnum {
  Boost = 'boost',
  Tier = 'tier',
  Base = 'base'
}

export function CreateCbxRateQuoteResponseDataFromJSON(json: any): CreateCbxRateQuoteResponseData {
  return CreateCbxRateQuoteResponseDataFromJSONTyped(json, false);
}

export function CreateCbxRateQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRateQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rateBps': json['rateBps'],
    'cents': json['cents'],
    'maturationDays': json['maturationDays'],
    'source': json['source'],
    'tierSlug': !exists(json, 'tierSlug') ? undefined : json['tierSlug'],
    'boostName': !exists(json, 'boostName') ? undefined : json['boostName'],
    'stakeBoostBps': json['stakeBoostBps'],
    'clamped': json['clamped'],
  };
}

export function CreateCbxRateQuoteResponseDataToJSON(value?: CreateCbxRateQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rateBps': value.rateBps,
    'cents': value.cents,
    'maturationDays': value.maturationDays,
    'source': value.source,
    'tierSlug': value.tierSlug,
    'boostName': value.boostName,
    'stakeBoostBps': value.stakeBoostBps,
    'clamped': value.clamped,
  };
}

