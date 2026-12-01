import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticOfferResponseDataKpisOffersDelta {
  state: GetAnalyticOfferResponseDataKpisOffersDeltaStateEnum;
  pct?: number | null;
  pp?: number | null;
  prev?: number | null;
  good?: boolean | null;
}

export enum GetAnalyticOfferResponseDataKpisOffersDeltaStateEnum {
  Flat = 'flat',
  None = 'none',
  Up = 'up',
  Down = 'down',
  New = 'new',
  Insufficient = 'insufficient'
}

export function GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json: any): GetAnalyticOfferResponseDataKpisOffersDelta {
  return GetAnalyticOfferResponseDataKpisOffersDeltaFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseDataKpisOffersDeltaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataKpisOffersDelta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'state': json['state'],
    'pct': !exists(json, 'pct') ? undefined : json['pct'],
    'pp': !exists(json, 'pp') ? undefined : json['pp'],
    'prev': !exists(json, 'prev') ? undefined : json['prev'],
    'good': !exists(json, 'good') ? undefined : json['good'],
  };
}

export function GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value?: GetAnalyticOfferResponseDataKpisOffersDelta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'state': value.state,
    'pct': value.pct,
    'pp': value.pp,
    'prev': value.prev,
    'good': value.good,
  };
}

