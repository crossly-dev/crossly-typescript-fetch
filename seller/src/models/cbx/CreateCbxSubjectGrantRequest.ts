import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSubjectGrantRequest {
  baseUnits: any | null;
  kind: CreateCbxSubjectGrantRequestKindEnum;
  expiresAt?: string;
  batchId?: string;
  externalId?: string;
  memo?: string;
}

export enum CreateCbxSubjectGrantRequestKindEnum {
  AdCredit = 'grant_ad_credit',
  WholesaleCredit = 'grant_wholesale_credit',
  Promo = 'grant_promo',
  Makegood = 'grant_makegood'
}

export function CreateCbxSubjectGrantRequestFromJSON(json: any): CreateCbxSubjectGrantRequest {
  return CreateCbxSubjectGrantRequestFromJSONTyped(json, false);
}

export function CreateCbxSubjectGrantRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectGrantRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'baseUnits': json['baseUnits'],
    'kind': json['kind'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'externalId': !exists(json, 'externalId') ? undefined : json['externalId'],
    'memo': !exists(json, 'memo') ? undefined : json['memo'],
  };
}

export function CreateCbxSubjectGrantRequestToJSON(value?: CreateCbxSubjectGrantRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'baseUnits': value.baseUnits,
    'kind': value.kind,
    'expiresAt': value.expiresAt,
    'batchId': value.batchId,
    'externalId': value.externalId,
    'memo': value.memo,
  };
}

