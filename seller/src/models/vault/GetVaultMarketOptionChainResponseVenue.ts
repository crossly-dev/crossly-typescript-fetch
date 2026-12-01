import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionChainResponseVenue {
  mode: GetVaultMarketOptionChainResponseVenueModeEnum;
  partnerMissing: Array<string>;
  selfMissing: Array<string>;
  termsVersion?: string | null;
  practice: boolean;
}

export enum GetVaultMarketOptionChainResponseVenueModeEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function GetVaultMarketOptionChainResponseVenueFromJSON(json: any): GetVaultMarketOptionChainResponseVenue {
  return GetVaultMarketOptionChainResponseVenueFromJSONTyped(json, false);
}

export function GetVaultMarketOptionChainResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionChainResponseVenue {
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

export function GetVaultMarketOptionChainResponseVenueToJSON(value?: GetVaultMarketOptionChainResponseVenue | null): any {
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

