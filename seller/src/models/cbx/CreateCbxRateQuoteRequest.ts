import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxAccrualPurchaseRequestTarget,
  CreateCbxAccrualPurchaseRequestTargetFromJSON,
  CreateCbxAccrualPurchaseRequestTargetFromJSONTyped,
  CreateCbxAccrualPurchaseRequestTargetToJSON,
} from './CreateCbxAccrualPurchaseRequestTarget.ts';

export interface CreateCbxRateQuoteRequest {
  subjectId: string;
  paidCents: number;
  tierSlug?: string;
  target?: CreateCbxAccrualPurchaseRequestTarget;
}

export function CreateCbxRateQuoteRequestFromJSON(json: any): CreateCbxRateQuoteRequest {
  return CreateCbxRateQuoteRequestFromJSONTyped(json, false);
}

export function CreateCbxRateQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRateQuoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'paidCents': json['paidCents'],
    'tierSlug': !exists(json, 'tierSlug') ? undefined : json['tierSlug'],
    'target': !exists(json, 'target') ? undefined : CreateCbxAccrualPurchaseRequestTargetFromJSON(json['target']),
  };
}

export function CreateCbxRateQuoteRequestToJSON(value?: CreateCbxRateQuoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'paidCents': value.paidCents,
    'tierSlug': value.tierSlug,
    'target': CreateCbxAccrualPurchaseRequestTargetToJSON(value.target),
  };
}

