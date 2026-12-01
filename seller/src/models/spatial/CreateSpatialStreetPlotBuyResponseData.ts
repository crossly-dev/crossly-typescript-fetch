import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMarketPlotRentResponseDataOneOf2Placed,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSONTyped,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON,
} from '../world/CreateWorldMarketPlotRentResponseDataOneOf2Placed.ts';

export interface CreateSpatialStreetPlotBuyResponseData {
  done?: boolean;
  paymentId?: string;
  requiresAction?: boolean;
  clientSecret?: string | null;
  deedId?: string;
  address?: string;
  priceCents?: number;
  paidThrough?: string;
  placed?: CreateWorldMarketPlotRentResponseDataOneOf2Placed | null;
}

export function CreateSpatialStreetPlotBuyResponseDataFromJSON(json: any): CreateSpatialStreetPlotBuyResponseData {
  return CreateSpatialStreetPlotBuyResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialStreetPlotBuyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetPlotBuyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'done': !exists(json, 'done') ? undefined : json['done'],
    'paymentId': !exists(json, 'paymentId') ? undefined : json['paymentId'],
    'requiresAction': !exists(json, 'requiresAction') ? undefined : json['requiresAction'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'deedId': !exists(json, 'deedId') ? undefined : json['deedId'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'placed': !exists(json, 'placed') ? undefined : CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON(json['placed']),
  };
}

export function CreateSpatialStreetPlotBuyResponseDataToJSON(value?: CreateSpatialStreetPlotBuyResponseData | null): any {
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
    'deedId': value.deedId,
    'address': value.address,
    'priceCents': value.priceCents,
    'paidThrough': value.paidThrough,
    'placed': CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON(value.placed),
  };
}

