import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxRedemptionRequest {
  serviceKind: string;
  listPriceCents: number;
  subjectId: string;
  externalId: string;
}

export function CreateCbxRedemptionRequestFromJSON(json: any): CreateCbxRedemptionRequest {
  return CreateCbxRedemptionRequestFromJSONTyped(json, false);
}

export function CreateCbxRedemptionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRedemptionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'serviceKind': json['serviceKind'],
    'listPriceCents': json['listPriceCents'],
    'subjectId': json['subjectId'],
    'externalId': json['externalId'],
  };
}

export function CreateCbxRedemptionRequestToJSON(value?: CreateCbxRedemptionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'serviceKind': value.serviceKind,
    'listPriceCents': value.listPriceCents,
    'subjectId': value.subjectId,
    'externalId': value.externalId,
  };
}

