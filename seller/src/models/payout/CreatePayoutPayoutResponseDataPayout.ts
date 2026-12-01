import { exists, mapValues } from '../../runtime.ts';
export interface CreatePayoutPayoutResponseDataPayout {
  id: string;
  amountCents: number;
  currency: string;
  /**
   * paid | pending | in_transit | canceled | failed
   */
  status: string;
  /**
   * standard | instant
   */
  method: string;
  arrivalDate: string;
  createdAt: string;
  failureMessage?: string | null;
}

export function CreatePayoutPayoutResponseDataPayoutFromJSON(json: any): CreatePayoutPayoutResponseDataPayout {
  return CreatePayoutPayoutResponseDataPayoutFromJSONTyped(json, false);
}

export function CreatePayoutPayoutResponseDataPayoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutPayoutResponseDataPayout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'amountCents': json['amountCents'],
    'currency': json['currency'],
    'status': json['status'],
    'method': json['method'],
    'arrivalDate': json['arrivalDate'],
    'createdAt': json['createdAt'],
    'failureMessage': !exists(json, 'failureMessage') ? undefined : json['failureMessage'],
  };
}

export function CreatePayoutPayoutResponseDataPayoutToJSON(value?: CreatePayoutPayoutResponseDataPayout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'amountCents': value.amountCents,
    'currency': value.currency,
    'status': value.status,
    'method': value.method,
    'arrivalDate': value.arrivalDate,
    'createdAt': value.createdAt,
    'failureMessage': value.failureMessage,
  };
}

