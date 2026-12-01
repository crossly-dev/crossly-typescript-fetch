import { exists, mapValues } from '../../runtime.ts';
export interface GetImportSiteResponseDataSites {
  marketplaceId: string;
  name: string;
  domain: string;
  /**
   * Listings seen on this site (all of them when imported, a sample's count when live).
   */
  count: number;
}

export function GetImportSiteResponseDataSitesFromJSON(json: any): GetImportSiteResponseDataSites {
  return GetImportSiteResponseDataSitesFromJSONTyped(json, false);
}

export function GetImportSiteResponseDataSitesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetImportSiteResponseDataSites {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketplaceId': json['marketplaceId'],
    'name': json['name'],
    'domain': json['domain'],
    'count': json['count'],
  };
}

export function GetImportSiteResponseDataSitesToJSON(value?: GetImportSiteResponseDataSites | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketplaceId': value.marketplaceId,
    'name': value.name,
    'domain': value.domain,
    'count': value.count,
  };
}

