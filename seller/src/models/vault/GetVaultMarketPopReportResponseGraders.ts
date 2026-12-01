import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPopReportResponseGraders {
  graderSlug: string;
  graderName: string;
  source: GetVaultMarketPopReportResponseGradersSourceEnum;
  /**
   * The report's own date, YYYY-MM-DD.
   */
  asOf: string;
  /**
   * When Crossly last wrote it (ISO), or null.
   */
  updatedAt?: string | null;
  total: number;
  grades: Array<{ [key: string]: any; }>;
}

export enum GetVaultMarketPopReportResponseGradersSourceEnum {
  Provider = 'provider',
  Ops = 'ops'
}

export function GetVaultMarketPopReportResponseGradersFromJSON(json: any): GetVaultMarketPopReportResponseGraders {
  return GetVaultMarketPopReportResponseGradersFromJSONTyped(json, false);
}

export function GetVaultMarketPopReportResponseGradersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPopReportResponseGraders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'source': json['source'],
    'asOf': json['asOf'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'total': json['total'],
    'grades': json['grades'],
  };
}

export function GetVaultMarketPopReportResponseGradersToJSON(value?: GetVaultMarketPopReportResponseGraders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'source': value.source,
    'asOf': value.asOf,
    'updatedAt': value.updatedAt,
    'total': value.total,
    'grades': value.grades,
  };
}

