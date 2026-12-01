import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxClaimQuoteRequest {
  subjectId: string;
  baseUnits: any | null;
  centsPerToken: number;
  networkCostCents?: number;
}

export function CreateCbxClaimQuoteRequestFromJSON(json: any): CreateCbxClaimQuoteRequest {
  return CreateCbxClaimQuoteRequestFromJSONTyped(json, false);
}

export function CreateCbxClaimQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimQuoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'baseUnits': json['baseUnits'],
    'centsPerToken': json['centsPerToken'],
    'networkCostCents': !exists(json, 'networkCostCents') ? undefined : json['networkCostCents'],
  };
}

export function CreateCbxClaimQuoteRequestToJSON(value?: CreateCbxClaimQuoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'baseUnits': value.baseUnits,
    'centsPerToken': value.centsPerToken,
    'networkCostCents': value.networkCostCents,
  };
}

