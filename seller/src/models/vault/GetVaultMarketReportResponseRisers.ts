import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketReportResponseRisers {
  bookKey: string;
  fromCents?: number | null;
  toCents?: number | null;
  trades: number;
  quality: GetVaultMarketReportResponseRisersQualityEnum;
  moveBps: number;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
}

export enum GetVaultMarketReportResponseRisersQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketReportResponseRisersFromJSON(json: any): GetVaultMarketReportResponseRisers {
  return GetVaultMarketReportResponseRisersFromJSONTyped(json, false);
}

export function GetVaultMarketReportResponseRisersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseRisers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'fromCents': !exists(json, 'fromCents') ? undefined : json['fromCents'],
    'toCents': !exists(json, 'toCents') ? undefined : json['toCents'],
    'trades': json['trades'],
    'quality': json['quality'],
    'moveBps': json['moveBps'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function GetVaultMarketReportResponseRisersToJSON(value?: GetVaultMarketReportResponseRisers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'fromCents': value.fromCents,
    'toCents': value.toCents,
    'trades': value.trades,
    'quality': value.quality,
    'moveBps': value.moveBps,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
  };
}

