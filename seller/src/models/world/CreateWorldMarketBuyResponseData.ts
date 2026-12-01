import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMarketPlotRentResponseDataOneOf2Placed,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSONTyped,
  CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON,
} from './CreateWorldMarketPlotRentResponseDataOneOf2Placed.ts';

export interface CreateWorldMarketBuyResponseData {
  done?: boolean;
  paymentId?: string;
  requiresAction?: boolean;
  clientSecret?: string | null;
  deedId?: string;
  priceCents?: number;
  paidThrough?: string;
  placed?: CreateWorldMarketPlotRentResponseDataOneOf2Placed | null;
  streetId?: string;
  slug?: string;
}

export function CreateWorldMarketBuyResponseDataFromJSON(json: any): CreateWorldMarketBuyResponseData {
  return CreateWorldMarketBuyResponseDataFromJSONTyped(json, false);
}

export function CreateWorldMarketBuyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketBuyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'done': !exists(json, 'done') ? undefined : json['done'],
    'paymentId': !exists(json, 'paymentId') ? undefined : json['paymentId'],
    'requiresAction': !exists(json, 'requiresAction') ? undefined : json['requiresAction'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'deedId': !exists(json, 'deedId') ? undefined : json['deedId'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'placed': !exists(json, 'placed') ? undefined : CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON(json['placed']),
    'streetId': !exists(json, 'streetId') ? undefined : json['streetId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
  };
}

export function CreateWorldMarketBuyResponseDataToJSON(value?: CreateWorldMarketBuyResponseData | null): any {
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
    'priceCents': value.priceCents,
    'paidThrough': value.paidThrough,
    'placed': CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON(value.placed),
    'streetId': value.streetId,
    'slug': value.slug,
  };
}

