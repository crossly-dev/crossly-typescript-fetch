import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingRentalQuoteResponseDataLines,
  CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSONTyped,
  CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON,
} from './CreateBuyerCatalogListingRentalQuoteResponseDataLines.ts';

export interface CreateBuyerCatalogListingRentalResponseDataQuote {
  problem?: string | null;
  unit?: number | null;
  startDate: string;
  endDate: string;
  days: number;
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

export function CreateBuyerCatalogListingRentalResponseDataQuoteFromJSON(json: any): CreateBuyerCatalogListingRentalResponseDataQuote {
  return CreateBuyerCatalogListingRentalResponseDataQuoteFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalResponseDataQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalResponseDataQuote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'problem': !exists(json, 'problem') ? undefined : json['problem'],
    'unit': !exists(json, 'unit') ? undefined : json['unit'],
    'startDate': json['startDate'],
    'endDate': json['endDate'],
    'days': json['days'],
    'lines': ((json['lines'] as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataLinesFromJSON)),
    'rentCents': json['rentCents'],
    'cleaningFeeCents': json['cleaningFeeCents'],
    'damageWaiverCents': json['damageWaiverCents'],
    'depositCents': json['depositCents'],
    'depositNote': !exists(json, 'depositNote') ? undefined : json['depositNote'],
    'chargeableCents': json['chargeableCents'],
  };
}

export function CreateBuyerCatalogListingRentalResponseDataQuoteToJSON(value?: CreateBuyerCatalogListingRentalResponseDataQuote | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'problem': value.problem,
    'unit': value.unit,
    'startDate': value.startDate,
    'endDate': value.endDate,
    'days': value.days,
    'lines': ((value.lines as Array<any>).map(CreateBuyerCatalogListingRentalQuoteResponseDataLinesToJSON)),
    'rentCents': value.rentCents,
    'cleaningFeeCents': value.cleaningFeeCents,
    'damageWaiverCents': value.damageWaiverCents,
    'depositCents': value.depositCents,
    'depositNote': value.depositNote,
    'chargeableCents': value.chargeableCents,
  };
}

