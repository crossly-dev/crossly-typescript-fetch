import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderEvidenceResponseDataSealSeals {
  position: number;
  spot?: string | null;
  hasDispatch: boolean;
  hasArrival: boolean;
  arrivalSource?: GetOrderEvidenceResponseDataSealSealsArrivalSourceEnum;
  assessment: { [key: string]: any; };
}

export enum GetOrderEvidenceResponseDataSealSealsArrivalSourceEnum {
  Buyer = 'buyer',
  Courier = 'courier'
}

export function GetOrderEvidenceResponseDataSealSealsFromJSON(json: any): GetOrderEvidenceResponseDataSealSeals {
  return GetOrderEvidenceResponseDataSealSealsFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataSealSealsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataSealSeals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'position': json['position'],
    'spot': !exists(json, 'spot') ? undefined : json['spot'],
    'hasDispatch': json['hasDispatch'],
    'hasArrival': json['hasArrival'],
    'arrivalSource': !exists(json, 'arrivalSource') ? undefined : json['arrivalSource'],
    'assessment': json['assessment'],
  };
}

export function GetOrderEvidenceResponseDataSealSealsToJSON(value?: GetOrderEvidenceResponseDataSealSeals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'position': value.position,
    'spot': value.spot,
    'hasDispatch': value.hasDispatch,
    'hasArrival': value.hasArrival,
    'arrivalSource': value.arrivalSource,
    'assessment': value.assessment,
  };
}

