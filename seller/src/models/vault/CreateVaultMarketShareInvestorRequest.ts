import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareInvestorRequest {
  acceptTerms: string;
  accredited?: boolean | null;
  annualIncomeCents?: number | null;
  netWorthCents?: number | null;
}

export function CreateVaultMarketShareInvestorRequestFromJSON(json: any): CreateVaultMarketShareInvestorRequest {
  return CreateVaultMarketShareInvestorRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareInvestorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareInvestorRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'acceptTerms': json['acceptTerms'],
    'accredited': !exists(json, 'accredited') ? undefined : json['accredited'],
    'annualIncomeCents': !exists(json, 'annualIncomeCents') ? undefined : json['annualIncomeCents'],
    'netWorthCents': !exists(json, 'netWorthCents') ? undefined : json['netWorthCents'],
  };
}

export function CreateVaultMarketShareInvestorRequestToJSON(value?: CreateVaultMarketShareInvestorRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'acceptTerms': value.acceptTerms,
    'accredited': value.accredited,
    'annualIncomeCents': value.annualIncomeCents,
    'netWorthCents': value.netWorthCents,
  };
}

