import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareInvestorResponseInvestorOfferings,
  GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSON,
  GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSONTyped,
  GetVaultMarketShareInvestorResponseInvestorOfferingsToJSON,
} from './GetVaultMarketShareInvestorResponseInvestorOfferings.ts';

export interface GetVaultMarketShareInvestorResponseInvestor {
  status: string;
  termsVersion?: string | null;
  termsCurrent: boolean;
  accredited: boolean;
  annualIncomeCents?: number | null;
  netWorthCents?: number | null;
  attestedAt?: string | null;
  regALimitCents?: number | null;
  bdLimitCents?: number | null;
  bdLimitAt?: string | null;
  attestationDue: boolean;
  offerings: Array<GetVaultMarketShareInvestorResponseInvestorOfferings>;
}

export function GetVaultMarketShareInvestorResponseInvestorFromJSON(json: any): GetVaultMarketShareInvestorResponseInvestor {
  return GetVaultMarketShareInvestorResponseInvestorFromJSONTyped(json, false);
}

export function GetVaultMarketShareInvestorResponseInvestorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareInvestorResponseInvestor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'termsCurrent': json['termsCurrent'],
    'accredited': json['accredited'],
    'annualIncomeCents': !exists(json, 'annualIncomeCents') ? undefined : json['annualIncomeCents'],
    'netWorthCents': !exists(json, 'netWorthCents') ? undefined : json['netWorthCents'],
    'attestedAt': !exists(json, 'attestedAt') ? undefined : json['attestedAt'],
    'regALimitCents': !exists(json, 'regALimitCents') ? undefined : json['regALimitCents'],
    'bdLimitCents': !exists(json, 'bdLimitCents') ? undefined : json['bdLimitCents'],
    'bdLimitAt': !exists(json, 'bdLimitAt') ? undefined : json['bdLimitAt'],
    'attestationDue': json['attestationDue'],
    'offerings': ((json['offerings'] as Array<any>).map(GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSON)),
  };
}

export function GetVaultMarketShareInvestorResponseInvestorToJSON(value?: GetVaultMarketShareInvestorResponseInvestor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'termsVersion': value.termsVersion,
    'termsCurrent': value.termsCurrent,
    'accredited': value.accredited,
    'annualIncomeCents': value.annualIncomeCents,
    'netWorthCents': value.netWorthCents,
    'attestedAt': value.attestedAt,
    'regALimitCents': value.regALimitCents,
    'bdLimitCents': value.bdLimitCents,
    'bdLimitAt': value.bdLimitAt,
    'attestationDue': value.attestationDue,
    'offerings': ((value.offerings as Array<any>).map(GetVaultMarketShareInvestorResponseInvestorOfferingsToJSON)),
  };
}

