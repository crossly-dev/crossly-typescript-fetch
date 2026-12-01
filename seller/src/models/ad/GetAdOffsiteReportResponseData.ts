import { exists, mapValues } from '../../runtime.ts';
export interface GetAdOffsiteReportResponseData {
  spendCents: number;
  mediaCostCents: number;
  managementFeeCents: number;
  impressions: number;
  clicks: number;
  conversions: number;
  attributedRevenueCents: number;
  spilloverConversions: number;
  spilloverRevenueCents: number;
  returnBps: number;
  enabled: boolean;
  autoPausedAt?: string | null;
  autoPausedReason?: string | null;
}

export function GetAdOffsiteReportResponseDataFromJSON(json: any): GetAdOffsiteReportResponseData {
  return GetAdOffsiteReportResponseDataFromJSONTyped(json, false);
}

export function GetAdOffsiteReportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteReportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spendCents': json['spendCents'],
    'mediaCostCents': json['mediaCostCents'],
    'managementFeeCents': json['managementFeeCents'],
    'impressions': json['impressions'],
    'clicks': json['clicks'],
    'conversions': json['conversions'],
    'attributedRevenueCents': json['attributedRevenueCents'],
    'spilloverConversions': json['spilloverConversions'],
    'spilloverRevenueCents': json['spilloverRevenueCents'],
    'returnBps': json['returnBps'],
    'enabled': json['enabled'],
    'autoPausedAt': !exists(json, 'autoPausedAt') ? undefined : json['autoPausedAt'],
    'autoPausedReason': !exists(json, 'autoPausedReason') ? undefined : json['autoPausedReason'],
  };
}

export function GetAdOffsiteReportResponseDataToJSON(value?: GetAdOffsiteReportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spendCents': value.spendCents,
    'mediaCostCents': value.mediaCostCents,
    'managementFeeCents': value.managementFeeCents,
    'impressions': value.impressions,
    'clicks': value.clicks,
    'conversions': value.conversions,
    'attributedRevenueCents': value.attributedRevenueCents,
    'spilloverConversions': value.spilloverConversions,
    'spilloverRevenueCents': value.spilloverRevenueCents,
    'returnBps': value.returnBps,
    'enabled': value.enabled,
    'autoPausedAt': value.autoPausedAt,
    'autoPausedReason': value.autoPausedReason,
  };
}

