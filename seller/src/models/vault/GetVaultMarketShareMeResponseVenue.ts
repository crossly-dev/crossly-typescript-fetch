import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareMeResponseVenue {
  mode: GetVaultMarketShareMeResponseVenueModeEnum;
  live: boolean;
  missing: Array<string>;
  issuer?: string | null;
  termsVersion?: string | null;
  operator: string;
  moneyHeldBy: string;
}

export enum GetVaultMarketShareMeResponseVenueModeEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function GetVaultMarketShareMeResponseVenueFromJSON(json: any): GetVaultMarketShareMeResponseVenue {
  return GetVaultMarketShareMeResponseVenueFromJSONTyped(json, false);
}

export function GetVaultMarketShareMeResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareMeResponseVenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'live': json['live'],
    'missing': json['missing'],
    'issuer': !exists(json, 'issuer') ? undefined : json['issuer'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'operator': json['operator'],
    'moneyHeldBy': json['moneyHeldBy'],
  };
}

export function GetVaultMarketShareMeResponseVenueToJSON(value?: GetVaultMarketShareMeResponseVenue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'live': value.live,
    'missing': value.missing,
    'issuer': value.issuer,
    'termsVersion': value.termsVersion,
    'operator': value.operator,
    'moneyHeldBy': value.moneyHeldBy,
  };
}

