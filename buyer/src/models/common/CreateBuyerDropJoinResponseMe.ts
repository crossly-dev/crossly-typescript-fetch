import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerDropJoinResponseMe {
  entryId?: string | null;
  joinedAt?: string | null;
  inLine: boolean;
  /**
   * 1-based place in the line (cosmetic: it does not change the odds).
   */
  place?: number | null;
  drawRank?: number | null;
  outcome?: CreateBuyerDropJoinResponseMeOutcomeEnum;
  holdExpiresAt?: string | null;
  checkoutPath?: string | null;
  /**
   * While a winner's hold is live: the listing to put in the cart from the world (via drop:<id>).
   */
  listingSlug?: string | null;
  eligible: boolean;
  /**
   * Why not, when not: 'sign_in' | 'verified_only'.
   */
  ineligibleReason?: string | null;
}

export enum CreateBuyerDropJoinResponseMeOutcomeEnum {
  Expired = 'expired',
  Won = 'won',
  Waitlist = 'waitlist',
  Claimed = 'claimed'
}

export function CreateBuyerDropJoinResponseMeFromJSON(json: any): CreateBuyerDropJoinResponseMe {
  return CreateBuyerDropJoinResponseMeFromJSONTyped(json, false);
}

export function CreateBuyerDropJoinResponseMeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerDropJoinResponseMe {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entryId': !exists(json, 'entryId') ? undefined : json['entryId'],
    'joinedAt': !exists(json, 'joinedAt') ? undefined : json['joinedAt'],
    'inLine': json['inLine'],
    'place': !exists(json, 'place') ? undefined : json['place'],
    'drawRank': !exists(json, 'drawRank') ? undefined : json['drawRank'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
    'holdExpiresAt': !exists(json, 'holdExpiresAt') ? undefined : json['holdExpiresAt'],
    'checkoutPath': !exists(json, 'checkoutPath') ? undefined : json['checkoutPath'],
    'listingSlug': !exists(json, 'listingSlug') ? undefined : json['listingSlug'],
    'eligible': json['eligible'],
    'ineligibleReason': !exists(json, 'ineligibleReason') ? undefined : json['ineligibleReason'],
  };
}

export function CreateBuyerDropJoinResponseMeToJSON(value?: CreateBuyerDropJoinResponseMe | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entryId': value.entryId,
    'joinedAt': value.joinedAt,
    'inLine': value.inLine,
    'place': value.place,
    'drawRank': value.drawRank,
    'outcome': value.outcome,
    'holdExpiresAt': value.holdExpiresAt,
    'checkoutPath': value.checkoutPath,
    'listingSlug': value.listingSlug,
    'eligible': value.eligible,
    'ineligibleReason': value.ineligibleReason,
  };
}

