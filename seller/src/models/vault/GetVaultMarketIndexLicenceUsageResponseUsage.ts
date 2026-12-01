import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexLicenceUsageResponseUsage {
  indexSlug?: string | null;
  endpoint: string;
  dcm: string;
  reads: number;
  firstAt: string;
  lastAt: string;
}

export function GetVaultMarketIndexLicenceUsageResponseUsageFromJSON(json: any): GetVaultMarketIndexLicenceUsageResponseUsage {
  return GetVaultMarketIndexLicenceUsageResponseUsageFromJSONTyped(json, false);
}

export function GetVaultMarketIndexLicenceUsageResponseUsageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexLicenceUsageResponseUsage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'indexSlug': !exists(json, 'indexSlug') ? undefined : json['indexSlug'],
    'endpoint': json['endpoint'],
    'dcm': json['dcm'],
    'reads': json['reads'],
    'firstAt': json['firstAt'],
    'lastAt': json['lastAt'],
  };
}

export function GetVaultMarketIndexLicenceUsageResponseUsageToJSON(value?: GetVaultMarketIndexLicenceUsageResponseUsage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'indexSlug': value.indexSlug,
    'endpoint': value.endpoint,
    'dcm': value.dcm,
    'reads': value.reads,
    'firstAt': value.firstAt,
    'lastAt': value.lastAt,
  };
}

