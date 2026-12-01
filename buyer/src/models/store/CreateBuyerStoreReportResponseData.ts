import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerStoreReportResponseData {
  ok: boolean;
  reportId?: string | null;
  /**
   * true = folded into your earlier report that is still under review.
   */
  updated: boolean;
}

export function CreateBuyerStoreReportResponseDataFromJSON(json: any): CreateBuyerStoreReportResponseData {
  return CreateBuyerStoreReportResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerStoreReportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerStoreReportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'reportId': !exists(json, 'reportId') ? undefined : json['reportId'],
    'updated': json['updated'],
  };
}

export function CreateBuyerStoreReportResponseDataToJSON(value?: CreateBuyerStoreReportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'reportId': value.reportId,
    'updated': value.updated,
  };
}

