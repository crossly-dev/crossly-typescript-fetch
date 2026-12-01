import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxClaimResponseData {
  claimId: string;
  status: string;
  requestedBaseUnits: string;
  serviceFeeBaseUnits: string;
  networkFeeBaseUnits: string;
  netBaseUnits: string;
}

export function CreateCbxClaimResponseDataFromJSON(json: any): CreateCbxClaimResponseData {
  return CreateCbxClaimResponseDataFromJSONTyped(json, false);
}

export function CreateCbxClaimResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'claimId': json['claimId'],
    'status': json['status'],
    'requestedBaseUnits': json['requestedBaseUnits'],
    'serviceFeeBaseUnits': json['serviceFeeBaseUnits'],
    'networkFeeBaseUnits': json['networkFeeBaseUnits'],
    'netBaseUnits': json['netBaseUnits'],
  };
}

export function CreateCbxClaimResponseDataToJSON(value?: CreateCbxClaimResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'claimId': value.claimId,
    'status': value.status,
    'requestedBaseUnits': value.requestedBaseUnits,
    'serviceFeeBaseUnits': value.serviceFeeBaseUnits,
    'networkFeeBaseUnits': value.networkFeeBaseUnits,
    'netBaseUnits': value.netBaseUnits,
  };
}

