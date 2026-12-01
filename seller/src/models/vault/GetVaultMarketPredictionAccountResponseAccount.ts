import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionAccountResponseAccount {
  venue: GetVaultMarketPredictionAccountResponseAccountVenueEnum;
  status: string;
  opened: boolean;
  region?: string | null;
  termsVersion?: string | null;
  termsAcceptedAt?: string | null;
}

export enum GetVaultMarketPredictionAccountResponseAccountVenueEnum {
  Self = 'self',
  Partner = 'partner'
}

export function GetVaultMarketPredictionAccountResponseAccountFromJSON(json: any): GetVaultMarketPredictionAccountResponseAccount {
  return GetVaultMarketPredictionAccountResponseAccountFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionAccountResponseAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionAccountResponseAccount {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venue': json['venue'],
    'status': json['status'],
    'opened': json['opened'],
    'region': !exists(json, 'region') ? undefined : json['region'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'termsAcceptedAt': !exists(json, 'termsAcceptedAt') ? undefined : json['termsAcceptedAt'],
  };
}

export function GetVaultMarketPredictionAccountResponseAccountToJSON(value?: GetVaultMarketPredictionAccountResponseAccount | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venue': value.venue,
    'status': value.status,
    'opened': value.opened,
    'region': value.region,
    'termsVersion': value.termsVersion,
    'termsAcceptedAt': value.termsAcceptedAt,
  };
}

