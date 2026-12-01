import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxClaimResponseData {
  claimId: string;
  status: string;
  requestedBaseUnits: string;
  netBaseUnits: string;
  txSig?: string | null;
  failureReason?: string | null;
  attempts: number;
  createdAt: Date;
  confirmedAt?: Date | null;
}

export function GetCbxClaimResponseDataFromJSON(json: any): GetCbxClaimResponseData {
  return GetCbxClaimResponseDataFromJSONTyped(json, false);
}

export function GetCbxClaimResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxClaimResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'claimId': json['claimId'],
    'status': json['status'],
    'requestedBaseUnits': json['requestedBaseUnits'],
    'netBaseUnits': json['netBaseUnits'],
    'txSig': !exists(json, 'txSig') ? undefined : json['txSig'],
    'failureReason': !exists(json, 'failureReason') ? undefined : json['failureReason'],
    'attempts': json['attempts'],
    'createdAt': (new Date(json['createdAt'])),
    'confirmedAt': !exists(json, 'confirmedAt') ? undefined : (json['confirmedAt'] === null ? null : new Date(json['confirmedAt'])),
  };
}

export function GetCbxClaimResponseDataToJSON(value?: GetCbxClaimResponseData | null): any {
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
    'netBaseUnits': value.netBaseUnits,
    'txSig': value.txSig,
    'failureReason': value.failureReason,
    'attempts': value.attempts,
    'createdAt': (value.createdAt.toISOString()),
    'confirmedAt': value.confirmedAt === undefined ? undefined : (value.confirmedAt === null ? null : value.confirmedAt.toISOString()),
  };
}

