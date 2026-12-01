import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingRentalQuoteResponseDataBuyout,
  CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSONTyped,
  CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutToJSON,
} from './CreateBuyerCatalogListingRentalQuoteResponseDataBuyout.ts';
import {
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellation,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSONTyped,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationToJSON,
} from './CreateBuyerCatalogListingRentalQuoteResponseDataCancellation.ts';
import {
  CreateBuyerCatalogListingRentalQuoteResponseDataLines,
  CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSONTyped,
  CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON,
} from './CreateBuyerCatalogListingRentalQuoteResponseDataLines.ts';

export interface CreateBuyerCatalogListingRentalQuoteResponseData {
  fulfilment: CreateBuyerCatalogListingRentalQuoteResponseDataFulfilmentEnum;
  shippingCents?: number | null;
  totalCents?: number | null;
  needsApproval: boolean;
  cancellation: CreateBuyerCatalogListingRentalQuoteResponseDataCancellation;
  buyout: CreateBuyerCatalogListingRentalQuoteResponseDataBuyout;
  problem?: string | null;
  startDate: string;
  endDate: string;
  days: number;
  /**
   * The unit the booking would hold (null when none is free).
   */
  unit?: number | null;
  lines: Array<CreateBuyerCatalogListingRentalQuoteResponseDataLines>;
  /**
   * Rent after discounts.
   */
  rentCents: number;
  cleaningFeeCents: number;
  damageWaiverCents: number;
  depositCents: number;
  /**
   * Why the deposit is 0 or lowered, when it is.
   */
  depositNote?: string | null;
  /**
   * Everything but shipping and the deposit: what the seller's fee is taken on.
   */
  chargeableCents: number;
}

export enum CreateBuyerCatalogListingRentalQuoteResponseDataFulfilmentEnum {
  Ship = 'ship',
  Pickup = 'pickup'
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponseData {
  return CreateBuyerCatalogListingRentalQuoteResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fulfilment': json['fulfilment'],
    'shippingCents': !exists(json, 'shippingCents') ? undefined : json['shippingCents'],
    'totalCents': !exists(json, 'totalCents') ? undefined : json['totalCents'],
    'needsApproval': json['needsApproval'],
    'cancellation': CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSON(json['cancellation']),
    'buyout': CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSON(json['buyout']),
    'problem': !exists(json, 'problem') ? undefined : json['problem'],
    'startDate': json['startDate'],
    'endDate': json['endDate'],
    'days': json['days'],
    'unit': !exists(json, 'unit') ? undefined : json['unit'],
    'lines': ((json['lines'] as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON)),
    'rentCents': json['rentCents'],
    'cleaningFeeCents': json['cleaningFeeCents'],
    'damageWaiverCents': json['damageWaiverCents'],
    'depositCents': json['depositCents'],
    'depositNote': !exists(json, 'depositNote') ? undefined : json['depositNote'],
    'chargeableCents': json['chargeableCents'],
  };
}

export function CreateBuyerCatalogListingRentalQuoteResponseDataToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fulfilment': value.fulfilment,
    'shippingCents': value.shippingCents,
    'totalCents': value.totalCents,
    'needsApproval': value.needsApproval,
    'cancellation': CreateBuyerCatalogListingRentalQuoteResponseDataCancellationToJSON(value.cancellation),
    'buyout': CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutToJSON(value.buyout),
    'problem': value.problem,
    'startDate': value.startDate,
    'endDate': value.endDate,
    'days': value.days,
    'unit': value.unit,
    'lines': ((value.lines as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON)),
    'rentCents': value.rentCents,
    'cleaningFeeCents': value.cleaningFeeCents,
    'damageWaiverCents': value.damageWaiverCents,
    'depositCents': value.depositCents,
    'depositNote': value.depositNote,
    'chargeableCents': value.chargeableCents,
  };
}

