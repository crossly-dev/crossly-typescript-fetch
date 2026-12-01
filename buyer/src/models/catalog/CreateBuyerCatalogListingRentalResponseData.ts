import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingRentalResponseDataQuote,
  CreateBuyerCatalogListingRentalResponseDataQuoteFromJSON,
  CreateBuyerCatalogListingRentalResponseDataQuoteFromJSONTyped,
  CreateBuyerCatalogListingRentalResponseDataQuoteToJSON,
} from './CreateBuyerCatalogListingRentalResponseDataQuote.ts';

export interface CreateBuyerCatalogListingRentalResponseData {
  rentalId: string;
  clientSecret?: string | null;
  totalCents: number;
  needsApproval: boolean;
  quote: CreateBuyerCatalogListingRentalResponseDataQuote;
}

export function CreateBuyerCatalogListingRentalResponseDataFromJSON(json: any): CreateBuyerCatalogListingRentalResponseData {
  return CreateBuyerCatalogListingRentalResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rentalId': json['rentalId'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'totalCents': json['totalCents'],
    'needsApproval': json['needsApproval'],
    'quote': CreateBuyerCatalogListingRentalResponseDataQuoteFromJSON(json['quote']),
  };
}

export function CreateBuyerCatalogListingRentalResponseDataToJSON(value?: CreateBuyerCatalogListingRentalResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rentalId': value.rentalId,
    'clientSecret': value.clientSecret,
    'totalCents': value.totalCents,
    'needsApproval': value.needsApproval,
    'quote': CreateBuyerCatalogListingRentalResponseDataQuoteToJSON(value.quote),
  };
}

