import { exists, mapValues } from '../../runtime.ts';
export interface GetListingOfferFloorResponse {
  /**
   * The lowest gross price an offer may be accepted or countered at here, or null for none.
   */
  grossCents?: number | null;
  origin?: GetListingOfferFloorResponseOriginEnum;
  /**
   * As the seller entered it (a take-home figure for a net floor; the cost for break-even).
   */
  rawCents?: number | null;
  isNet: boolean;
  /**
   * Plain words for the reason line and the UI hint.
   */
  text?: string | null;
  /**
   * What a net conversion had to assume (no weight: shipping not deducted).
   */
  assumptions: Array<string>;
  /**
   * The same floor under the names a decision uses (decideOffer floorSource): grossCents, origin.
   */
  floorCents?: number | null;
  floorSource?: GetListingOfferFloorResponseFloorSourceEnum;
}

export enum GetListingOfferFloorResponseOriginEnum {
  Listing = 'listing',
  Item = 'item',
  BreakEven = 'break_even'
}/**
*/
export enum GetListingOfferFloorResponseFloorSourceEnum {
  Listing = 'listing',
  Item = 'item',
  BreakEven = 'break_even'
}

export function GetListingOfferFloorResponseFromJSON(json: any): GetListingOfferFloorResponse {
  return GetListingOfferFloorResponseFromJSONTyped(json, false);
}

export function GetListingOfferFloorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingOfferFloorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grossCents': !exists(json, 'grossCents') ? undefined : json['grossCents'],
    'origin': !exists(json, 'origin') ? undefined : json['origin'],
    'rawCents': !exists(json, 'rawCents') ? undefined : json['rawCents'],
    'isNet': json['isNet'],
    'text': !exists(json, 'text') ? undefined : json['text'],
    'assumptions': json['assumptions'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'floorSource': !exists(json, 'floorSource') ? undefined : json['floorSource'],
  };
}

export function GetListingOfferFloorResponseToJSON(value?: GetListingOfferFloorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grossCents': value.grossCents,
    'origin': value.origin,
    'rawCents': value.rawCents,
    'isNet': value.isNet,
    'text': value.text,
    'assumptions': value.assumptions,
    'floorCents': value.floorCents,
    'floorSource': value.floorSource,
  };
}

