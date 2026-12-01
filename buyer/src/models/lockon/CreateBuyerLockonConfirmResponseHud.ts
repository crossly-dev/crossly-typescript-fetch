import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerLockonConfirmResponseHudAction,
  CreateBuyerLockonConfirmResponseHudActionFromJSON,
  CreateBuyerLockonConfirmResponseHudActionFromJSONTyped,
  CreateBuyerLockonConfirmResponseHudActionToJSON,
} from './CreateBuyerLockonConfirmResponseHudAction.ts';
import {
  CreateBuyerLockonConfirmResponseHudConfirm,
  CreateBuyerLockonConfirmResponseHudConfirmFromJSON,
  CreateBuyerLockonConfirmResponseHudConfirmFromJSONTyped,
  CreateBuyerLockonConfirmResponseHudConfirmToJSON,
} from './CreateBuyerLockonConfirmResponseHudConfirm.ts';
import {
  CreateBuyerLockonConfirmResponseHudCoupon,
  CreateBuyerLockonConfirmResponseHudCouponFromJSON,
  CreateBuyerLockonConfirmResponseHudCouponFromJSONTyped,
  CreateBuyerLockonConfirmResponseHudCouponToJSON,
} from './CreateBuyerLockonConfirmResponseHudCoupon.ts';
import {
  CreateBuyerLockonConfirmResponseHudFacts,
  CreateBuyerLockonConfirmResponseHudFactsFromJSON,
  CreateBuyerLockonConfirmResponseHudFactsFromJSONTyped,
  CreateBuyerLockonConfirmResponseHudFactsToJSON,
} from './CreateBuyerLockonConfirmResponseHudFacts.ts';

export interface CreateBuyerLockonConfirmResponseHud {
  headline: string;
  subline?: string | null;
  facts: Array<CreateBuyerLockonConfirmResponseHudFacts>;
  action: CreateBuyerLockonConfirmResponseHudAction;
  /**
   * `win` earned a saving, `info` found something, `none` found nothing.
   */
  tone: CreateBuyerLockonConfirmResponseHudToneEnum;
  /**
   * Image for the lens card, when there is a match worth showing.
   */
  imageUrl?: string | null;
  coupon?: CreateBuyerLockonConfirmResponseHudCoupon | null;
  confirm?: CreateBuyerLockonConfirmResponseHudConfirm | null;
}

export enum CreateBuyerLockonConfirmResponseHudToneEnum {
  Info = 'info',
  None = 'none',
  Win = 'win'
}

export function CreateBuyerLockonConfirmResponseHudFromJSON(json: any): CreateBuyerLockonConfirmResponseHud {
  return CreateBuyerLockonConfirmResponseHudFromJSONTyped(json, false);
}

export function CreateBuyerLockonConfirmResponseHudFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseHud {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'headline': json['headline'],
    'subline': !exists(json, 'subline') ? undefined : json['subline'],
    'facts': ((json['facts'] as Array<any>).map(CreateBuyerLockonConfirmResponseHudFactsFromJSON)),
    'action': CreateBuyerLockonConfirmResponseHudActionFromJSON(json['action']),
    'tone': json['tone'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'coupon': !exists(json, 'coupon') ? undefined : CreateBuyerLockonConfirmResponseHudCouponFromJSON(json['coupon']),
    'confirm': !exists(json, 'confirm') ? undefined : CreateBuyerLockonConfirmResponseHudConfirmFromJSON(json['confirm']),
  };
}

export function CreateBuyerLockonConfirmResponseHudToJSON(value?: CreateBuyerLockonConfirmResponseHud | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'headline': value.headline,
    'subline': value.subline,
    'facts': ((value.facts as Array<any>).map(CreateBuyerLockonConfirmResponseHudFactsToJSON)),
    'action': CreateBuyerLockonConfirmResponseHudActionToJSON(value.action),
    'tone': value.tone,
    'imageUrl': value.imageUrl,
    'coupon': CreateBuyerLockonConfirmResponseHudCouponToJSON(value.coupon),
    'confirm': CreateBuyerLockonConfirmResponseHudConfirmToJSON(value.confirm),
  };
}

