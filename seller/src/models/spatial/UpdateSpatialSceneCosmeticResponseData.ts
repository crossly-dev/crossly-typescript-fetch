import { exists, mapValues } from '../../runtime.ts';
import {
  GetShowroomResponseDataRoomProps,
  GetShowroomResponseDataRoomPropsFromJSON,
  GetShowroomResponseDataRoomPropsFromJSONTyped,
  GetShowroomResponseDataRoomPropsToJSON,
} from '../showroom/GetShowroomResponseDataRoomProps.ts';

export interface UpdateSpatialSceneCosmeticResponseData {
  /**
   * Lighting rig. Themes ARE rigs in this codebase, not paint.
   */
  theme?: string | null;
  /**
   * Wall and floor surfaces.
   */
  wall?: UpdateSpatialSceneCosmeticResponseDataWallEnum;
  floor?: UpdateSpatialSceneCosmeticResponseDataFloorEnum;
  /**
   * The cove strip's colour. The single most character-defining knob.
   */
  coveColour?: string | null;
  /**
   * Cove brightness multiplier, clamped. A room you cannot look at is not a
   * room somebody gets to sell from.
   */
  coveIntensity?: number | null;
  /**
   * Decorative props. Never containers — see CosmeticProp.
   */
  props?: Array<GetShowroomResponseDataRoomProps> | null;
  /**
   * How this room's door presents itself in the hall. See SHOPFRONT_STYLES.
   * 
   * Undefined means "never chosen", which the renderer reads as
   * SHOPFRONT_DEFAULT — NOT as `none`. The two are different answers and the
   * distinction is the whole reason this is optional rather than defaulted
   * here: a validator that filled in `fascia` would make "I explicitly want a
   * bare opening" unrepresentable.
   */
  shopfront?: UpdateSpatialSceneCosmeticResponseDataShopfrontEnum;
  /**
   * The awning's canvas colour, as hex.
   * 
   * Separate from `coveColour` on purpose. The cove is the light INSIDE a room
   * and the awning is fabric seen from outside it; a seller who wants a warm
   * room and a green awning should get both, and forcing one hex to serve two
   * materials is how you end up with a shop lit like its own signage.
   * 
   * The mesh is authored a neutral mid-tone precisely so this can multiply
   * over it without muddying.
   */
  shopfrontColour?: string | null;
  /**
   * Which BUILDING this shop stands in, on the street. See FACADE_STYLES.
   * 
   * Undefined means "never chosen", which the renderer reads as
   * FACADE_DEFAULT. Optional rather than defaulted here for the same reason
   * `shopfront` is: the validator's job is to say what was asked for, and the
   * renderer's job is to decide what an unanswered question looks like.
   * 
   * Still no coordinate, still no size: a facade names a mesh the street
   * places, and the street decides where. Size comes from the stake ladder in
   * `blockForRank`, never from here — see the plot rule in StreetPlots.
   */
  facade?: UpdateSpatialSceneCosmeticResponseDataFacadeEnum;
  /**
   * How the shop's name is lettered (shop-decor.ts SIGN_STYLES): `painted`
   * is free, the rest are premium decor (`sign_style`). Unset = painted.
   */
  signStyle?: UpdateSpatialSceneCosmeticResponseDataSignStyleEnum;
  /**
   * The sign's typeface (sign-lettering.ts SIGN_FONTS): free, any of them; the
   * letters are built in it with the sign style's finish. Unset = the style's own.
   */
  signFont?: UpdateSpatialSceneCosmeticResponseDataSignFontEnum;
  /**
   * The street window's lighting preset (Wave 10.3): the stall moods
   * (stall-decor.ts STALL_MOODS) lit behind the shop's window cards. Free.
   */
  windowMood?: UpdateSpatialSceneCosmeticResponseDataWindowMoodEnum;
  /**
   * How the cosmetic was obtained, for display and for support questions.
   */
  source?: UpdateSpatialSceneCosmeticResponseDataSourceEnum;
}

export enum UpdateSpatialSceneCosmeticResponseDataWallEnum {
  Metal = 'metal',
  Plaster = 'plaster',
  Concrete = 'concrete',
  Wood = 'wood',
  Walnut = 'walnut',
  Leather = 'leather',
  Felt = 'felt',
  Cardboard = 'cardboard',
  Marble = 'marble',
  Oak = 'oak',
  BrushedSteel = 'brushed_steel',
  Carpet = 'carpet',
  Tile = 'tile',
  PaintedMetal = 'painted_metal'
}/**
*/
export enum UpdateSpatialSceneCosmeticResponseDataFloorEnum {
  Metal = 'metal',
  Plaster = 'plaster',
  Concrete = 'concrete',
  Wood = 'wood',
  Walnut = 'walnut',
  Leather = 'leather',
  Felt = 'felt',
  Cardboard = 'cardboard',
  Marble = 'marble',
  Oak = 'oak',
  BrushedSteel = 'brushed_steel',
  Carpet = 'carpet',
  Tile = 'tile',
  PaintedMetal = 'painted_metal'
}/**
*/
export enum UpdateSpatialSceneCosmeticResponseDataShopfrontEnum {
  Full = 'full',
  None = 'none',
  Fascia = 'fascia',
  Awning = 'awning',
  NeonFascia = 'neon_fascia',
  GildedFascia = 'gilded_fascia',
  ScallopedAwning = 'scalloped_awning'
}/**
*/
export enum UpdateSpatialSceneCosmeticResponseDataFacadeEnum {
  Market = 'market',
  Classic = 'classic',
  Modern = 'modern',
  Boutique = 'boutique',
  ArtDeco = 'art_deco',
  Victorian = 'victorian',
  Brutalist = 'brutalist'
}/**
*/
export enum UpdateSpatialSceneCosmeticResponseDataSignStyleEnum {
  Painted = 'painted',
  Neon = 'neon',
  GoldLeaf = 'gold_leaf',
  BladeSign = 'blade_sign',
  Lightbox = 'lightbox'
}/**
*/
export enum UpdateSpatialSceneCosmeticResponseDataSignFontEnum {
  Classic = 'classic',
  Script = 'script',
  Roman = 'roman',
  Condensed = 'condensed',
  Slab = 'slab',
  Deco = 'deco',
  Brush = 'brush',
  Marker = 'marker'
}/**
*/
export enum UpdateSpatialSceneCosmeticResponseDataWindowMoodEnum {
  None = 'none',
  Party = 'party',
  Warm = 'warm',
  Candle = 'candle',
  Cool = 'cool'
}/**
*/
export enum UpdateSpatialSceneCosmeticResponseDataSourceEnum {
  Default = 'default',
  Event = 'event',
  Purchased = 'purchased'
}

export function UpdateSpatialSceneCosmeticResponseDataFromJSON(json: any): UpdateSpatialSceneCosmeticResponseData {
  return UpdateSpatialSceneCosmeticResponseDataFromJSONTyped(json, false);
}

export function UpdateSpatialSceneCosmeticResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneCosmeticResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'wall': !exists(json, 'wall') ? undefined : json['wall'],
    'floor': !exists(json, 'floor') ? undefined : json['floor'],
    'coveColour': !exists(json, 'coveColour') ? undefined : json['coveColour'],
    'coveIntensity': !exists(json, 'coveIntensity') ? undefined : json['coveIntensity'],
    'props': !exists(json, 'props') ? undefined : (json['props'] === null ? null : (json['props'] as Array<any>).map(GetShowroomResponseDataRoomPropsFromJSON)),
    'shopfront': !exists(json, 'shopfront') ? undefined : json['shopfront'],
    'shopfrontColour': !exists(json, 'shopfrontColour') ? undefined : json['shopfrontColour'],
    'facade': !exists(json, 'facade') ? undefined : json['facade'],
    'signStyle': !exists(json, 'signStyle') ? undefined : json['signStyle'],
    'signFont': !exists(json, 'signFont') ? undefined : json['signFont'],
    'windowMood': !exists(json, 'windowMood') ? undefined : json['windowMood'],
    'source': !exists(json, 'source') ? undefined : json['source'],
  };
}

export function UpdateSpatialSceneCosmeticResponseDataToJSON(value?: UpdateSpatialSceneCosmeticResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'theme': value.theme,
    'wall': value.wall,
    'floor': value.floor,
    'coveColour': value.coveColour,
    'coveIntensity': value.coveIntensity,
    'props': value.props === undefined ? undefined : (value.props === null ? null : (value.props as Array<any>).map(GetShowroomResponseDataRoomPropsToJSON)),
    'shopfront': value.shopfront,
    'shopfrontColour': value.shopfrontColour,
    'facade': value.facade,
    'signStyle': value.signStyle,
    'signFont': value.signFont,
    'windowMood': value.windowMood,
    'source': value.source,
  };
}

