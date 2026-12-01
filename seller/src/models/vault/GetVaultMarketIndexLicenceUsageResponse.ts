import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexLicenceUsageResponseUsage,
  GetVaultMarketIndexLicenceUsageResponseUsageFromJSON,
  GetVaultMarketIndexLicenceUsageResponseUsageFromJSONTyped,
  GetVaultMarketIndexLicenceUsageResponseUsageToJSON,
} from './GetVaultMarketIndexLicenceUsageResponseUsage.ts';

export interface GetVaultMarketIndexLicenceUsageResponse {
  days: number;
  usage: Array<GetVaultMarketIndexLicenceUsageResponseUsage>;
}

export function GetVaultMarketIndexLicenceUsageResponseFromJSON(json: any): GetVaultMarketIndexLicenceUsageResponse {
  return GetVaultMarketIndexLicenceUsageResponseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexLicenceUsageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexLicenceUsageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'usage': ((json['usage'] as Array<any>).map(GetVaultMarketIndexLicenceUsageResponseUsageFromJSON)),
  };
}

export function GetVaultMarketIndexLicenceUsageResponseToJSON(value?: GetVaultMarketIndexLicenceUsageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'usage': ((value.usage as Array<any>).map(GetVaultMarketIndexLicenceUsageResponseUsageToJSON)),
  };
}

