import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponsePartnerDcmPositions {
  symbol: string;
  kind?: string | null;
  indexSlug?: string | null;
  categorySlug?: string | null;
  side: GetVaultMarketRiskReportResponsePartnerDcmPositionsSideEnum;
  contracts: number;
  markPrice?: number | null;
  /**
   * Long +, short -, at the partner's mark; null for options or without a spec.
   */
  signedNotionalCents?: number | null;
  marginCents?: number | null;
  unrealizedPnlCents?: number | null;
  liquidationPrice?: number | null;
  /**
   * How far the mark is from liquidation, in bps of the mark; null when the partner gives no price.
   */
  toLiquidationBps?: number | null;
  /**
   * P&L if its index moved by the category scenario; null when not in the scenario.
   */
  scenarioPnlCents?: number | null;
}

export enum GetVaultMarketRiskReportResponsePartnerDcmPositionsSideEnum {
  Short = 'short',
  Long = 'long'
}

export function GetVaultMarketRiskReportResponsePartnerDcmPositionsFromJSON(json: any): GetVaultMarketRiskReportResponsePartnerDcmPositions {
  return GetVaultMarketRiskReportResponsePartnerDcmPositionsFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponsePartnerDcmPositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponsePartnerDcmPositions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': json['symbol'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'indexSlug': !exists(json, 'indexSlug') ? undefined : json['indexSlug'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'side': json['side'],
    'contracts': json['contracts'],
    'markPrice': !exists(json, 'markPrice') ? undefined : json['markPrice'],
    'signedNotionalCents': !exists(json, 'signedNotionalCents') ? undefined : json['signedNotionalCents'],
    'marginCents': !exists(json, 'marginCents') ? undefined : json['marginCents'],
    'unrealizedPnlCents': !exists(json, 'unrealizedPnlCents') ? undefined : json['unrealizedPnlCents'],
    'liquidationPrice': !exists(json, 'liquidationPrice') ? undefined : json['liquidationPrice'],
    'toLiquidationBps': !exists(json, 'toLiquidationBps') ? undefined : json['toLiquidationBps'],
    'scenarioPnlCents': !exists(json, 'scenarioPnlCents') ? undefined : json['scenarioPnlCents'],
  };
}

export function GetVaultMarketRiskReportResponsePartnerDcmPositionsToJSON(value?: GetVaultMarketRiskReportResponsePartnerDcmPositions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'kind': value.kind,
    'indexSlug': value.indexSlug,
    'categorySlug': value.categorySlug,
    'side': value.side,
    'contracts': value.contracts,
    'markPrice': value.markPrice,
    'signedNotionalCents': value.signedNotionalCents,
    'marginCents': value.marginCents,
    'unrealizedPnlCents': value.unrealizedPnlCents,
    'liquidationPrice': value.liquidationPrice,
    'toLiquidationBps': value.toLiquidationBps,
    'scenarioPnlCents': value.scenarioPnlCents,
  };
}

