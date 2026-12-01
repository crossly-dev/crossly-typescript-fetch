import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWidgetSummaryResponseMoversItems {
  bookKey: string;
  name?: string | null;
  label?: string | null;
  markCents?: number | null;
  markQuality: GetVaultMarketWidgetSummaryResponseMoversItemsMarkQualityEnum;
  change24hBps?: number | null;
  /**
   * Units you hold of it; 0 on the market board.
   */
  units: number;
  /**
   * The buyer app's screen for it (the widget opens `crosslyshop:/` + this).
   */
  appPath: string;
  webUrl: string;
}

export enum GetVaultMarketWidgetSummaryResponseMoversItemsMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketWidgetSummaryResponseMoversItemsFromJSON(json: any): GetVaultMarketWidgetSummaryResponseMoversItems {
  return GetVaultMarketWidgetSummaryResponseMoversItemsFromJSONTyped(json, false);
}

export function GetVaultMarketWidgetSummaryResponseMoversItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetSummaryResponseMoversItems {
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
    'units': json['units'],
    'appPath': json['appPath'],
    'webUrl': json['webUrl'],
  };
}

export function GetVaultMarketWidgetSummaryResponseMoversItemsToJSON(value?: GetVaultMarketWidgetSummaryResponseMoversItems | null): any {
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
    'units': value.units,
    'appPath': value.appPath,
    'webUrl': value.webUrl,
  };
}

