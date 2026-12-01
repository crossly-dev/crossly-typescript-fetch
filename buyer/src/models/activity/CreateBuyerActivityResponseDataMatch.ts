import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerActivityResponseDataMatchCatalog,
  CreateBuyerActivityResponseDataMatchCatalogFromJSON,
  CreateBuyerActivityResponseDataMatchCatalogFromJSONTyped,
  CreateBuyerActivityResponseDataMatchCatalogToJSON,
} from './CreateBuyerActivityResponseDataMatchCatalog.ts';
import {
  CreateBuyerActivityResponseDataMatchOffer,
  CreateBuyerActivityResponseDataMatchOfferFromJSON,
  CreateBuyerActivityResponseDataMatchOfferFromJSONTyped,
  CreateBuyerActivityResponseDataMatchOfferToJSON,
} from './CreateBuyerActivityResponseDataMatchOffer.ts';

export interface CreateBuyerActivityResponseDataMatch {
  verdict: CreateBuyerActivityResponseDataMatchVerdictEnum;
  offer: CreateBuyerActivityResponseDataMatchOffer;
  /**
   * Positive when cheaper. Null when no page price was supplied.
   */
  savingCents?: number | null;
  /**
   * TRUE means the offer's condition and the page's are comparable. False
   * means we matched the item but not its state — a used Crossly copy against
   * a retailer's new one — and the UI must say so rather than claim a saving.
   */
  conditionComparable: boolean;
  /**
   * Always false today. Crossly shipping is computed at checkout from the
   * buyer's address, which Scout does not have and should not send. Present so
   * the surface that renders "before shipping" is reading a fact rather than
   * hard-coding an assumption that stops being true when we add it.
   */
  shippingKnown: boolean;
  catalog?: CreateBuyerActivityResponseDataMatchCatalog | null;
  /**
   * Other buyable offers for the SAME item, cheapest first, best excluded.
   * 
   * Deliberately not "you might also like". We have no behavioural data to
   * build that from, and inventing it would put unrelated items under a badge
   * whose entire value is that it only ever appears when we have the thing the
   * buyer is actually looking at.
   * 
   * What these ARE is the same product from other sellers, in other
   * conditions, at other prices — which is the choice a buyer on a product
   * page genuinely wants, and the one a single "cheapest" result hides.
   */
  alternates: Array<CreateBuyerActivityResponseDataMatchOffer>;
}

export enum CreateBuyerActivityResponseDataMatchVerdictEnum {
  Cheaper = 'cheaper',
  NotCheaper = 'not_cheaper',
  NoPagePrice = 'no_page_price',
  CurrencyMismatch = 'currency_mismatch'
}

export function CreateBuyerActivityResponseDataMatchFromJSON(json: any): CreateBuyerActivityResponseDataMatch {
  return CreateBuyerActivityResponseDataMatchFromJSONTyped(json, false);
}

export function CreateBuyerActivityResponseDataMatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityResponseDataMatch {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verdict': json['verdict'],
    'offer': CreateBuyerActivityResponseDataMatchOfferFromJSON(json['offer']),
    'savingCents': !exists(json, 'savingCents') ? undefined : json['savingCents'],
    'conditionComparable': json['conditionComparable'],
    'shippingKnown': json['shippingKnown'],
    'catalog': !exists(json, 'catalog') ? undefined : CreateBuyerActivityResponseDataMatchCatalogFromJSON(json['catalog']),
    'alternates': ((json['alternates'] as Array<any>).map(CreateBuyerActivityResponseDataMatchOfferFromJSON)),
  };
}

export function CreateBuyerActivityResponseDataMatchToJSON(value?: CreateBuyerActivityResponseDataMatch | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verdict': value.verdict,
    'offer': CreateBuyerActivityResponseDataMatchOfferToJSON(value.offer),
    'savingCents': value.savingCents,
    'conditionComparable': value.conditionComparable,
    'shippingKnown': value.shippingKnown,
    'catalog': CreateBuyerActivityResponseDataMatchCatalogToJSON(value.catalog),
    'alternates': ((value.alternates as Array<any>).map(CreateBuyerActivityResponseDataMatchOfferToJSON)),
  };
}

