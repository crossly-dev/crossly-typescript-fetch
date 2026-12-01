import { exists, mapValues } from '../../runtime.ts';
export interface CreatePayoutPayoutRequest {
  method: CreatePayoutPayoutRequestMethodEnum;
  amountCents?: number;
  destination?: string;
  idempotencyKey?: string;
}

export enum CreatePayoutPayoutRequestMethodEnum {
  Instant = 'instant',
  Standard = 'standard'
}

export function CreatePayoutPayoutRequestFromJSON(json: any): CreatePayoutPayoutRequest {
  return CreatePayoutPayoutRequestFromJSONTyped(json, false);
}

export function CreatePayoutPayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutPayoutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'method': json['method'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'destination': !exists(json, 'destination') ? undefined : json['destination'],
    'idempotencyKey': !exists(json, 'idempotencyKey') ? undefined : json['idempotencyKey'],
  };
}

export function CreatePayoutPayoutRequestToJSON(value?: CreatePayoutPayoutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'method': value.method,
    'amountCents': value.amountCents,
    'destination': value.destination,
    'idempotencyKey': value.idempotencyKey,
  };
}

