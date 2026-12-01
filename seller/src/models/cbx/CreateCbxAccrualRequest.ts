import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxAccrualRequest {
  subjectId: string;
  cents: number;
  /**
   * Your id for this accrual. Strongly recommended: it is what makes a
   * retried webhook a no-op instead of a double credit.
   */
  sourceExternalId?: string;
  sourceKind?: CreateCbxAccrualRequestSourceKindEnum;
  /**
   * Override the merchant's configured maturation window, in days.
   */
  maturationDays?: number;
}

export enum CreateCbxAccrualRequestSourceKindEnum {
  Campaign = 'campaign',
  MerchantApi = 'merchant_api'
}

export function CreateCbxAccrualRequestFromJSON(json: any): CreateCbxAccrualRequest {
  return CreateCbxAccrualRequestFromJSONTyped(json, false);
}

export function CreateCbxAccrualRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'cents': json['cents'],
    'sourceExternalId': !exists(json, 'sourceExternalId') ? undefined : json['sourceExternalId'],
    'sourceKind': !exists(json, 'sourceKind') ? undefined : json['sourceKind'],
    'maturationDays': !exists(json, 'maturationDays') ? undefined : json['maturationDays'],
  };
}

export function CreateCbxAccrualRequestToJSON(value?: CreateCbxAccrualRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'cents': value.cents,
    'sourceExternalId': value.sourceExternalId,
    'sourceKind': value.sourceKind,
    'maturationDays': value.maturationDays,
  };
}

