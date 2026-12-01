import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionChainResponseVenue {
  mode: GetBuyerVaultMarketOptionChainResponseVenueModeEnum;
  partnerMissing: Array<string>;
  selfMissing: Array<string>;
  termsVersion?: string | null;
  practice: boolean;
}

export enum GetBuyerVaultMarketOptionChainResponseVenueModeEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function GetBuyerVaultMarketOptionChainResponseVenueFromJSON(json: any): GetBuyerVaultMarketOptionChainResponseVenue {
  return GetBuyerVaultMarketOptionChainResponseVenueFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionChainResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionChainResponseVenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'partnerMissing': json['partnerMissing'],
    'selfMissing': json['selfMissing'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'practice': json['practice'],
  };
}

export function GetBuyerVaultMarketOptionChainResponseVenueToJSON(value?: GetBuyerVaultMarketOptionChainResponseVenue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'partnerMissing': value.partnerMissing,
    'selfMissing': value.selfMissing,
    'termsVersion': value.termsVersion,
    'practice': value.practice,
  };
}

