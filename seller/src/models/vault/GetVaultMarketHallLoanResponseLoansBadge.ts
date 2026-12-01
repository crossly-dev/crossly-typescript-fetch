import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHallLoanResponseLoansBadge {
  label: string;
  /**
   * One plain sentence under the badge.
   */
  detail: string;
  onShowNow: boolean;
  exhibitions: number;
}

export function GetVaultMarketHallLoanResponseLoansBadgeFromJSON(json: any): GetVaultMarketHallLoanResponseLoansBadge {
  return GetVaultMarketHallLoanResponseLoansBadgeFromJSONTyped(json, false);
}

export function GetVaultMarketHallLoanResponseLoansBadgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponseLoansBadge {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'detail': json['detail'],
    'onShowNow': json['onShowNow'],
    'exhibitions': json['exhibitions'],
  };
}

export function GetVaultMarketHallLoanResponseLoansBadgeToJSON(value?: GetVaultMarketHallLoanResponseLoansBadge | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'detail': value.detail,
    'onShowNow': value.onShowNow,
    'exhibitions': value.exhibitions,
  };
}

