import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketFeeQuoteResponsePrograms {
  lp: boolean;
  dmm: boolean;
  volumeTier: boolean;
  memberTier?: GetVaultMarketFeeQuoteResponseProgramsMemberTierEnum;
}

export enum GetVaultMarketFeeQuoteResponseProgramsMemberTierEnum {
  Pro = 'pro',
  Classic = 'classic'
}

export function GetVaultMarketFeeQuoteResponseProgramsFromJSON(json: any): GetVaultMarketFeeQuoteResponsePrograms {
  return GetVaultMarketFeeQuoteResponseProgramsFromJSONTyped(json, false);
}

export function GetVaultMarketFeeQuoteResponseProgramsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFeeQuoteResponsePrograms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lp': json['lp'],
    'dmm': json['dmm'],
    'volumeTier': json['volumeTier'],
    'memberTier': !exists(json, 'memberTier') ? undefined : json['memberTier'],
  };
}

export function GetVaultMarketFeeQuoteResponseProgramsToJSON(value?: GetVaultMarketFeeQuoteResponsePrograms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lp': value.lp,
    'dmm': value.dmm,
    'volumeTier': value.volumeTier,
    'memberTier': value.memberTier,
  };
}

