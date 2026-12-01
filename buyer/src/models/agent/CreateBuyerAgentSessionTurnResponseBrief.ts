import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAgentSessionResponseBriefPending,
  CreateBuyerAgentSessionResponseBriefPendingFromJSON,
  CreateBuyerAgentSessionResponseBriefPendingFromJSONTyped,
  CreateBuyerAgentSessionResponseBriefPendingToJSON,
} from './CreateBuyerAgentSessionResponseBriefPending.ts';
import {
  ForOccasion,
  ForOccasionFromJSON,
  ForOccasionFromJSONTyped,
  ForOccasionToJSON,
} from '../common/ForOccasion.ts';

export interface CreateBuyerAgentSessionTurnResponseBrief {
  /**
   * What the item is, in a few words: "chunky cream knit sweater".
   */
  want?: string | null;
  category?: string | null;
  brands?: Array<string> | null;
  avoidBrands?: Array<string> | null;
  /**
   * Dollars.
   */
  minPrice?: number | null;
  maxPrice?: number | null;
  sizes?: Array<string> | null;
  colors?: Array<string> | null;
  /**
   * Allowed conditions (new | like_new | good | fair).
   */
  conditions?: Array<string> | null;
  /**
   * Words a match should have ("waterproof", "leather").
   */
  include?: Array<string> | null;
  /**
   * Words to stay away from ("logo", "cropped").
   */
  exclude?: Array<string> | null;
  freeShipping?: boolean | null;
  /**
   * Liked listings (slugs): "more like these".
   */
  anchors?: Array<string> | null;
  /**
   * Rejected listings (slugs): never again this session, and less like them.
   */
  rejected?: Array<string> | null;
  /**
   * The buyer sent a photo ("find me this"): search near it. The vector is on the session (photo_vec).
   */
  photo?: boolean | null;
  gift?: ForOccasion | null;
  /**
   * Several things bought together ("a jacket and boots"): each is searched on its own (outfit.ts).
   */
  parts?: Array<string> | null;
  /**
   * Dollars for ALL the parts together ("under $200 total").
   */
  totalMax?: number | null;
  pending?: CreateBuyerAgentSessionResponseBriefPending | null;
  /**
   * "Send me new picks every day" — sweep.ts posts new matches here once a day.
   */
  digest?: boolean | null;
  /**
   * ISO time of the last daily picks / price-drop check (the sweep's claim).
   */
  digestAt?: string | null;
  /**
   * slug -> the price (cents) a drop was last reported at, so one drop is told once.
   */
  dropsSeen?: { [key: string]: any; } | null;
}

export function CreateBuyerAgentSessionTurnResponseBriefFromJSON(json: any): CreateBuyerAgentSessionTurnResponseBrief {
  return CreateBuyerAgentSessionTurnResponseBriefFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionTurnResponseBriefFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionTurnResponseBrief {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'want': !exists(json, 'want') ? undefined : json['want'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'brands': !exists(json, 'brands') ? undefined : json['brands'],
    'avoidBrands': !exists(json, 'avoidBrands') ? undefined : json['avoidBrands'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
    'sizes': !exists(json, 'sizes') ? undefined : json['sizes'],
    'colors': !exists(json, 'colors') ? undefined : json['colors'],
    'conditions': !exists(json, 'conditions') ? undefined : json['conditions'],
    'include': !exists(json, 'include') ? undefined : json['include'],
    'exclude': !exists(json, 'exclude') ? undefined : json['exclude'],
    'freeShipping': !exists(json, 'freeShipping') ? undefined : json['freeShipping'],
    'anchors': !exists(json, 'anchors') ? undefined : json['anchors'],
    'rejected': !exists(json, 'rejected') ? undefined : json['rejected'],
    'photo': !exists(json, 'photo') ? undefined : json['photo'],
    'gift': !exists(json, 'gift') ? undefined : ForOccasionFromJSON(json['gift']),
    'parts': !exists(json, 'parts') ? undefined : json['parts'],
    'totalMax': !exists(json, 'totalMax') ? undefined : json['totalMax'],
    'pending': !exists(json, 'pending') ? undefined : CreateBuyerAgentSessionResponseBriefPendingFromJSON(json['pending']),
    'digest': !exists(json, 'digest') ? undefined : json['digest'],
    'digestAt': !exists(json, 'digestAt') ? undefined : json['digestAt'],
    'dropsSeen': !exists(json, 'dropsSeen') ? undefined : json['dropsSeen'],
  };
}

export function CreateBuyerAgentSessionTurnResponseBriefToJSON(value?: CreateBuyerAgentSessionTurnResponseBrief | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'want': value.want,
    'category': value.category,
    'brands': value.brands,
    'avoidBrands': value.avoidBrands,
    'minPrice': value.minPrice,
    'maxPrice': value.maxPrice,
    'sizes': value.sizes,
    'colors': value.colors,
    'conditions': value.conditions,
    'include': value.include,
    'exclude': value.exclude,
    'freeShipping': value.freeShipping,
    'anchors': value.anchors,
    'rejected': value.rejected,
    'photo': value.photo,
    'gift': ForOccasionToJSON(value.gift),
    'parts': value.parts,
    'totalMax': value.totalMax,
    'pending': CreateBuyerAgentSessionResponseBriefPendingToJSON(value.pending),
    'digest': value.digest,
    'digestAt': value.digestAt,
    'dropsSeen': value.dropsSeen,
  };
}

