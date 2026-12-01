import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareResponseVenue {
  mode: GetBuyerVaultMarketShareResponseVenueModeEnum;
  live: boolean;
  missing: Array<string>;
  issuer?: string | null;
  termsVersion?: string | null;
  operator: string;
  moneyHeldBy: string;
}

export enum GetBuyerVaultMarketShareResponseVenueModeEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function GetBuyerVaultMarketShareResponseVenueFromJSON(json: any): GetBuyerVaultMarketShareResponseVenue {
  return GetBuyerVaultMarketShareResponseVenueFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponseVenue {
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

export function GetBuyerVaultMarketShareResponseVenueToJSON(value?: GetBuyerVaultMarketShareResponseVenue | null): any {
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

