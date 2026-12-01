import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionBoothFeeResponse {
  paid: boolean;
  paidCents: number;
  paymentRef?: string | null;
  organiserCents?: number;
}

export function CreateWorldConventionBoothFeeResponseFromJSON(json: any): CreateWorldConventionBoothFeeResponse {
  return CreateWorldConventionBoothFeeResponseFromJSONTyped(json, false);
}

export function CreateWorldConventionBoothFeeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionBoothFeeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paid': json['paid'],
    'paidCents': json['paidCents'],
    'paymentRef': !exists(json, 'paymentRef') ? undefined : json['paymentRef'],
    'organiserCents': !exists(json, 'organiserCents') ? undefined : json['organiserCents'],
  };
}

export function CreateWorldConventionBoothFeeResponseToJSON(value?: CreateWorldConventionBoothFeeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paid': value.paid,
    'paidCents': value.paidCents,
    'paymentRef': value.paymentRef,
    'organiserCents': value.organiserCents,
  };
}

