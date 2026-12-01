import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionResponseVenue {
  mode: GetVaultMarketOptionResponseVenueModeEnum;
  partnerMissing: Array<string>;
  selfMissing: Array<string>;
  feedMissing: Array<string>;
  termsVersion?: string | null;
  practice: boolean;
}

export enum GetVaultMarketOptionResponseVenueModeEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function GetVaultMarketOptionResponseVenueFromJSON(json: any): GetVaultMarketOptionResponseVenue {
  return GetVaultMarketOptionResponseVenueFromJSONTyped(json, false);
}

export function GetVaultMarketOptionResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionResponseVenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'partnerMissing': json['partnerMissing'],
    'selfMissing': json['selfMissing'],
    'feedMissing': json['feedMissing'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'practice': json['practice'],
  };
}

export function GetVaultMarketOptionResponseVenueToJSON(value?: GetVaultMarketOptionResponseVenue | null): any {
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
    'feedMissing': value.feedMissing,
    'termsVersion': value.termsVersion,
    'practice': value.practice,
  };
}

