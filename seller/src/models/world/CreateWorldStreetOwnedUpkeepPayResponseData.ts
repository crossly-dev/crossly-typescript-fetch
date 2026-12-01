import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStreetOwnedUpkeepPayResponseData {
  requiresAction?: boolean;
  paymentId?: string;
  clientSecret?: string | null;
  paidThrough?: string;
  upkeep?: CreateWorldStreetOwnedUpkeepPayResponseDataUpkeepEnum;
  paidCents?: number;
}

export enum CreateWorldStreetOwnedUpkeepPayResponseDataUpkeepEnum {
  Active = 'active',
  Grace = 'grace',
  Delinquent = 'delinquent',
  Foreclosed = 'foreclosed'
}

export function CreateWorldStreetOwnedUpkeepPayResponseDataFromJSON(json: any): CreateWorldStreetOwnedUpkeepPayResponseData {
  return CreateWorldStreetOwnedUpkeepPayResponseDataFromJSONTyped(json, false);
}

export function CreateWorldStreetOwnedUpkeepPayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStreetOwnedUpkeepPayResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requiresAction': !exists(json, 'requiresAction') ? undefined : json['requiresAction'],
    'paymentId': !exists(json, 'paymentId') ? undefined : json['paymentId'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'upkeep': !exists(json, 'upkeep') ? undefined : json['upkeep'],
    'paidCents': !exists(json, 'paidCents') ? undefined : json['paidCents'],
  };
}

export function CreateWorldStreetOwnedUpkeepPayResponseDataToJSON(value?: CreateWorldStreetOwnedUpkeepPayResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requiresAction': value.requiresAction,
    'paymentId': value.paymentId,
    'clientSecret': value.clientSecret,
    'paidThrough': value.paidThrough,
    'upkeep': value.upkeep,
    'paidCents': value.paidCents,
  };
}

