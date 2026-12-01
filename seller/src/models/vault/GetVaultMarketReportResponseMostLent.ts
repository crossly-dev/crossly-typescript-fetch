import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketReportResponseMostLent {
  bookKey: string;
  loans: number;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
}

export function GetVaultMarketReportResponseMostLentFromJSON(json: any): GetVaultMarketReportResponseMostLent {
  return GetVaultMarketReportResponseMostLentFromJSONTyped(json, false);
}

export function GetVaultMarketReportResponseMostLentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseMostLent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'loans': json['loans'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function GetVaultMarketReportResponseMostLentToJSON(value?: GetVaultMarketReportResponseMostLent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'loans': value.loans,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
  };
}

