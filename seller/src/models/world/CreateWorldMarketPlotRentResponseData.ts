import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMarketPlotRentResponseDataOneOf2Placed,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSONTyped,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON,
} from './CreateWorldMarketPlotRentResponseDataOneOf2Placed.ts';

export interface CreateWorldMarketPlotRentResponseData {
  done?: boolean;
  paymentId?: string;
  requiresAction?: boolean;
  clientSecret?: string | null;
  leaseId?: string;
  paidThrough?: string | null;
  placed?: CreateWorldMarketPlotRentResponseDataOneOf2Placed | null;
}

export function CreateWorldMarketPlotRentResponseDataFromJSON(json: any): CreateWorldMarketPlotRentResponseData {
  return CreateWorldMarketPlotRentResponseDataFromJSONTyped(json, false);
}

export function CreateWorldMarketPlotRentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketPlotRentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'done': !exists(json, 'done') ? undefined : json['done'],
    'paymentId': !exists(json, 'paymentId') ? undefined : json['paymentId'],
    'requiresAction': !exists(json, 'requiresAction') ? undefined : json['requiresAction'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'leaseId': !exists(json, 'leaseId') ? undefined : json['leaseId'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'placed': !exists(json, 'placed') ? undefined : CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON(json['placed']),
  };
}

export function CreateWorldMarketPlotRentResponseDataToJSON(value?: CreateWorldMarketPlotRentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'done': value.done,
    'paymentId': value.paymentId,
    'requiresAction': value.requiresAction,
    'clientSecret': value.clientSecret,
    'leaseId': value.leaseId,
    'paidThrough': value.paidThrough,
    'placed': CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON(value.placed),
  };
}

