import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketReportResponseGradePremiums {
  bookKey: string;
  rawBookKey: string;
  gradeKey: string;
  gradedCents: number;
  rawCents: number;
  premiumBps: number;
  trades: number;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
}

export function GetVaultMarketReportResponseGradePremiumsFromJSON(json: any): GetVaultMarketReportResponseGradePremiums {
  return GetVaultMarketReportResponseGradePremiumsFromJSONTyped(json, false);
}

export function GetVaultMarketReportResponseGradePremiumsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseGradePremiums {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'rawBookKey': json['rawBookKey'],
    'gradeKey': json['gradeKey'],
    'gradedCents': json['gradedCents'],
    'rawCents': json['rawCents'],
    'premiumBps': json['premiumBps'],
    'trades': json['trades'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function GetVaultMarketReportResponseGradePremiumsToJSON(value?: GetVaultMarketReportResponseGradePremiums | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'rawBookKey': value.rawBookKey,
    'gradeKey': value.gradeKey,
    'gradedCents': value.gradedCents,
    'rawCents': value.rawCents,
    'premiumBps': value.premiumBps,
    'trades': value.trades,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
  };
}

