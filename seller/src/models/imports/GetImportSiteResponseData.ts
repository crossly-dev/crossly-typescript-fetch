import { exists, mapValues } from '../../runtime.ts';
import {
  GetImportSiteResponseDataSites,
  GetImportSiteResponseDataSitesFromJSON,
  GetImportSiteResponseDataSitesFromJSONTyped,
  GetImportSiteResponseDataSitesToJSON,
} from './GetImportSiteResponseDataSites.ts';

export interface GetImportSiteResponseData {
  platform: string;
  /**
   * The account's own site — the picker's default.
   */
  home?: string | null;
  sites: Array<GetImportSiteResponseDataSites>;
  /**
   * Where the counts came from.
   */
  source: GetImportSiteResponseDataSourceEnum;
}

export enum GetImportSiteResponseDataSourceEnum {
  None = 'none',
  Imported = 'imported',
  Sample = 'sample'
}

export function GetImportSiteResponseDataFromJSON(json: any): GetImportSiteResponseData {
  return GetImportSiteResponseDataFromJSONTyped(json, false);
}

export function GetImportSiteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetImportSiteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'home': !exists(json, 'home') ? undefined : json['home'],
    'sites': ((json['sites'] as Array<any>).map(GetImportSiteResponseDataSitesFromJSON)),
    'source': json['source'],
  };
}

export function GetImportSiteResponseDataToJSON(value?: GetImportSiteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'home': value.home,
    'sites': ((value.sites as Array<any>).map(GetImportSiteResponseDataSitesToJSON)),
    'source': value.source,
  };
}

