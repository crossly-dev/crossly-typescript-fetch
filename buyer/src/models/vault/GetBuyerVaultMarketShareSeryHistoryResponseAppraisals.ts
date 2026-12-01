import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryHistoryResponseAppraisals {
  id: string;
  cents: number;
  source: string;
  appraiser?: string | null;
  statementId?: string | null;
  hash?: string | null;
  note?: string | null;
  appraisedAt: string;
}

export function GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSON(json: any): GetBuyerVaultMarketShareSeryHistoryResponseAppraisals {
  return GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryHistoryResponseAppraisals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'cents': json['cents'],
    'source': json['source'],
    'appraiser': !exists(json, 'appraiser') ? undefined : json['appraiser'],
    'statementId': !exists(json, 'statementId') ? undefined : json['statementId'],
    'hash': !exists(json, 'hash') ? undefined : json['hash'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'appraisedAt': json['appraisedAt'],
  };
}

export function GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsToJSON(value?: GetBuyerVaultMarketShareSeryHistoryResponseAppraisals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'cents': value.cents,
    'source': value.source,
    'appraiser': value.appraiser,
    'statementId': value.statementId,
    'hash': value.hash,
    'note': value.note,
    'appraisedAt': value.appraisedAt,
  };
}

