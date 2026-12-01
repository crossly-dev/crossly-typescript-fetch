import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleFreightRequestAnswerRequest {
  quotedCents: number;
  note?: string;
}

export function CreateWholesaleFreightRequestAnswerRequestFromJSON(json: any): CreateWholesaleFreightRequestAnswerRequest {
  return CreateWholesaleFreightRequestAnswerRequestFromJSONTyped(json, false);
}

export function CreateWholesaleFreightRequestAnswerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleFreightRequestAnswerRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quotedCents': json['quotedCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateWholesaleFreightRequestAnswerRequestToJSON(value?: CreateWholesaleFreightRequestAnswerRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quotedCents': value.quotedCents,
    'note': value.note,
  };
}

