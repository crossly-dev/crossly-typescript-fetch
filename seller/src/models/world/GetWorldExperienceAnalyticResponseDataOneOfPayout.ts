import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOfPayout {
  lifetimeCreatorShareCents: number;
  lifetimeNetCents: number;
  pendingCents: number;
  availableCents: number;
  paidCents: number;
  commerceAffiliateCents: number;
  currency: string;
}

export function GetWorldExperienceAnalyticResponseDataOneOfPayoutFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOfPayout {
  return GetWorldExperienceAnalyticResponseDataOneOfPayoutFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOfPayoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOfPayout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lifetimeCreatorShareCents': json['lifetimeCreatorShareCents'],
    'lifetimeNetCents': json['lifetimeNetCents'],
    'pendingCents': json['pendingCents'],
    'availableCents': json['availableCents'],
    'paidCents': json['paidCents'],
    'commerceAffiliateCents': json['commerceAffiliateCents'],
    'currency': json['currency'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOfPayoutToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOfPayout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lifetimeCreatorShareCents': value.lifetimeCreatorShareCents,
    'lifetimeNetCents': value.lifetimeNetCents,
    'pendingCents': value.pendingCents,
    'availableCents': value.availableCents,
    'paidCents': value.paidCents,
    'commerceAffiliateCents': value.commerceAffiliateCents,
    'currency': value.currency,
  };
}

