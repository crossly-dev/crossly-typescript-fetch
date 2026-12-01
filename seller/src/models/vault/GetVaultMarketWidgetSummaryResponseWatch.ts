import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWidgetSummaryResponseWatch {
  bookKey: string;
  name?: string | null;
  label?: string | null;
  markCents?: number | null;
  markQuality: GetVaultMarketWidgetSummaryResponseWatchMarkQualityEnum;
  change24hBps?: number | null;
  change7dBps?: number | null;
  /**
   * The last daily marks, oldest first, in cents.
   */
  sparkline: Array<number>;
  /**
   * True when it is the key you picked for the widget; false when your pick is no longer watched and the newest watch stands in.
   */
  chosen: boolean;
  appPath: string;
  webUrl: string;
}

export enum GetVaultMarketWidgetSummaryResponseWatchMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketWidgetSummaryResponseWatchFromJSON(json: any): GetVaultMarketWidgetSummaryResponseWatch {
  return GetVaultMarketWidgetSummaryResponseWatchFromJSONTyped(json, false);
}

export function GetVaultMarketWidgetSummaryResponseWatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetSummaryResponseWatch {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': json['markQuality'],
    'change24hBps': !exists(json, 'change24hBps') ? undefined : json['change24hBps'],
    'change7dBps': !exists(json, 'change7dBps') ? undefined : json['change7dBps'],
    'sparkline': json['sparkline'],
    'chosen': json['chosen'],
    'appPath': json['appPath'],
    'webUrl': json['webUrl'],
  };
}

export function GetVaultMarketWidgetSummaryResponseWatchToJSON(value?: GetVaultMarketWidgetSummaryResponseWatch | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'name': value.name,
    'label': value.label,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'change24hBps': value.change24hBps,
    'change7dBps': value.change7dBps,
    'sparkline': value.sparkline,
    'chosen': value.chosen,
    'appPath': value.appPath,
    'webUrl': value.webUrl,
  };
}

