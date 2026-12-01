import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPublicResponseDataProfileContainers,
  GetSpatialPublicResponseDataProfileContainersFromJSON,
  GetSpatialPublicResponseDataProfileContainersFromJSONTyped,
  GetSpatialPublicResponseDataProfileContainersToJSON,
} from './GetSpatialPublicResponseDataProfileContainers.ts';
import {
  GetSpatialPublicResponseDataProfileDefaultGroupByItem,
  GetSpatialPublicResponseDataProfileDefaultGroupByItemFromJSON,
  GetSpatialPublicResponseDataProfileDefaultGroupByItemFromJSONTyped,
  GetSpatialPublicResponseDataProfileDefaultGroupByItemToJSON,
} from './GetSpatialPublicResponseDataProfileDefaultGroupByItem.ts';
import {
  GetSpatialPublicResponseDataProfileDefaultSortByItem,
  GetSpatialPublicResponseDataProfileDefaultSortByItemFromJSON,
  GetSpatialPublicResponseDataProfileDefaultSortByItemFromJSONTyped,
  GetSpatialPublicResponseDataProfileDefaultSortByItemToJSON,
} from './GetSpatialPublicResponseDataProfileDefaultSortByItem.ts';
import {
  GetSpatialPublicResponseDataProfileItemModelPoolItem,
  GetSpatialPublicResponseDataProfileItemModelPoolItemFromJSON,
  GetSpatialPublicResponseDataProfileItemModelPoolItemFromJSONTyped,
  GetSpatialPublicResponseDataProfileItemModelPoolItemToJSON,
} from './GetSpatialPublicResponseDataProfileItemModelPoolItem.ts';
import {
  GetSpatialPublicResponseDataProfileItemModelVariantsItem,
  GetSpatialPublicResponseDataProfileItemModelVariantsItemFromJSON,
  GetSpatialPublicResponseDataProfileItemModelVariantsItemFromJSONTyped,
  GetSpatialPublicResponseDataProfileItemModelVariantsItemToJSON,
} from './GetSpatialPublicResponseDataProfileItemModelVariantsItem.ts';
import {
  GetSpatialPublicResponseDataProfileItemSize,
  GetSpatialPublicResponseDataProfileItemSizeFromJSON,
  GetSpatialPublicResponseDataProfileItemSizeFromJSONTyped,
  GetSpatialPublicResponseDataProfileItemSizeToJSON,
} from './GetSpatialPublicResponseDataProfileItemSize.ts';

export interface GetSpatialPublicResponseDataProfile {
  /**
   * Matches `crossly_market_categories.slug`, or '*' for the fallback.
   */
  categorySlug: string;
  /**
   * A furniture set other than the category's: a key into
   * SYNTHETIC_ROOM_DRESSING (_dressing.ts). The synthetic rooms -- the Bullion
   * Vault, the One Lounge, the Trader and Collector lounges -- borrow another
   * room's LAYOUT, and this is what stops them borrowing its furniture too.
   */
  dressing?: string | null;
  /**
   * Room title, shown in the switcher.
   */
  label: string;
  /**
   * One line of why this space is shaped the way it is. Surfaced in the UI.
   */
  tagline: string;
  presentation: GetSpatialPublicResponseDataProfilePresentationEnum;
  /**
   * Force the room's arrangement/structure instead of deriving it from the
   * outermost container's model — for scenes laid out by KIND, not category
   * (e.g. the Trade Floor concourse). Unions kept in step with arrange.ts's
   * Arrangement/Structure (inlined here to avoid a module cycle). See
   * arrange.ts::arrangementFor.
   */
  arrangement?: GetSpatialPublicResponseDataProfileArrangementEnum;
  structure?: GetSpatialPublicResponseDataProfileStructureEnum;
  /**
   * The mesh one item is drawn as. See ItemModel — omit until a model exists,
   * and the renderer falls back to the photo quad.
   */
  itemModel?: GetSpatialPublicResponseDataProfileItemModelEnum;
  /**
   * Other meshes items in this category may be drawn as, chosen PER ITEM.
   * 
   * One model per category is right for a card room, where every object is the
   * same object. It is wrong for a wardrobe: a rail holds tees and jeans and
   * jackets, and drawing all of them as a tee would be a worse lie than the
   * flat quad it replaced, because a wrong SHAPE reads as information.
   * 
   * The renderer picks from `[itemModel, ...itemModelVariants]` using the
   * item's title — the same heuristic `silhouetteFor` already uses to choose a
   * garment outline, and for the same reason: the title is the only signal
   * present on every item, and a wrong guess costs a slightly odd shape rather
   * than the wrong item. `itemModel` is the fallback when nothing matches.
   * 
   * Deliberately NOT fuzzy-matched against a catalog — this picks a SHAPE, not
   * an identity. See docs/IDENTIFIER-FIRST.md for where that line sits.
   */
  itemModelVariants?: Array<GetSpatialPublicResponseDataProfileItemModelVariantsItem> | null;
  /**
   * The shapes an item may be drawn as when its title names NONE — spread
   * across by a stable hash of the item id, so a wall of untitled pairs is not
   * forty clones and the same pair is always the same shape. Only shapes that
   * are a fair guess for ANY item in the category belong here: a runner, a
   * court shoe and a canvas low, never a clog.
   */
  itemModelPool?: Array<GetSpatialPublicResponseDataProfileItemModelPoolItem> | null;
  itemSize: GetSpatialPublicResponseDataProfileItemSize;
  /**
   * The container ladder, OUTERMOST FIRST. A binder holds pages, a page holds
   * cards. The solver walks this to decide what to create next when the
   * current container fills up.
   */
  containers: Array<GetSpatialPublicResponseDataProfileContainers>;
  /**
   * Default grouping, in order. Each level becomes a divider or a container.
   */
  defaultGroupBy: Array<GetSpatialPublicResponseDataProfileDefaultGroupByItem>;
  /**
   * Default ordering inside a group.
   */
  defaultSortBy: Array<GetSpatialPublicResponseDataProfileDefaultSortByItem>;
  /**
   * A SEPARATE profile for graded/sealed copies of the same category.
   * 
   * This is not a flourish. Nobody puts a slabbed card in a binder — it does
   * not fit and it would be vandalism. Graded cards go on a wall, raw cards go
   * in pockets, and a space that ignores that is immediately wrong to the only
   * people who would use it. Same for CGC comics.
   */
  gradedVariant?: string | null;
}

export enum GetSpatialPublicResponseDataProfilePresentationEnum {
  Flat = 'flat',
  Slabbed = 'slabbed',
  Boxed = 'boxed',
  Cased = 'cased',
  Spined = 'spined',
  Hanging = 'hanging',
  Standing = 'standing'
}/**
*/
export enum GetSpatialPublicResponseDataProfileArrangementEnum {
  Table = 'table',
  Rail = 'rail',
  Wall = 'wall',
  ShelfRun = 'shelf-run',
  FloorStack = 'floor-stack',
  Spread = 'spread',
  Hall = 'hall'
}/**
*/
export enum GetSpatialPublicResponseDataProfileStructureEnum {
  None = 'none',
  Boards = 'boards',
  RailBar = 'rail-bar',
  Plinth = 'plinth',
  Partition = 'partition'
}/**
*/
export enum GetSpatialPublicResponseDataProfileItemModelEnum {
  Card = 'item-card',
  CardSlab = 'item-card-slab',
  Comic = 'item-comic',
  ComicSlab = 'item-comic-slab',
  Vinyl = 'item-vinyl',
  VinylDisc = 'item-vinyl-disc',
  FunkoBox = 'item-funko-box',
  LegoBox = 'item-lego-box',
  Minifig = 'item-minifig',
  GameCase = 'item-game-case',
  Book = 'item-book',
  FramedPrint = 'item-framed-print',
  Sneaker = 'item-sneaker',
  SneakerCourt = 'item-sneaker-court',
  SneakerHigh = 'item-sneaker-high',
  SneakerCanvas = 'item-sneaker-canvas',
  Slide = 'item-slide',
  Clog = 'item-clog',
  Boot = 'item-boot',
  BootChelsea = 'item-boot-chelsea',
  BootCowboy = 'item-boot-cowboy',
  BootShearling = 'item-boot-shearling',
  Heel = 'item-heel',
  Loafer = 'item-loafer',
  Oxford = 'item-oxford',
  Flat = 'item-flat',
  Sandal = 'item-sandal',
  Cleat = 'item-cleat',
  Handbag = 'item-handbag',
  BagTote = 'item-bag-tote',
  BagCrossbody = 'item-bag-crossbody',
  BagBackpack = 'item-bag-backpack',
  BagClutch = 'item-bag-clutch',
  Watch = 'item-watch',
  WatchBracelet = 'item-watch-bracelet',
  WatchTank = 'item-watch-tank',
  WatchSmart = 'item-watch-smart',
  Phone = 'item-phone',
  Laptop = 'item-laptop',
  Console = 'item-console',
  Controller = 'item-controller',
  Headphones = 'item-headphones',
  Camera = 'item-camera',
  Tablet = 'item-tablet',
  Handheld = 'item-handheld',
  Mouse = 'item-mouse',
  Keyboard = 'item-keyboard',
  Speaker = 'item-speaker',
  Earbuds = 'item-earbuds',
  TechBox = 'item-tech-box',
  SkateDeck = 'item-skate-deck',
  Tee = 'item-tee',
  Hoodie = 'item-hoodie',
  Crewneck = 'item-crewneck',
  TeeLs = 'item-tee-ls',
  Jacket = 'item-jacket',
  Jeans = 'item-jeans',
  Dress = 'item-dress',
  Skirt = 'item-skirt',
  Shorts = 'item-shorts',
  Tank = 'item-tank',
  Polo = 'item-polo',
  Shirt = 'item-shirt',
  Vest = 'item-vest',
  Cap = 'item-cap',
  Beanie = 'item-beanie',
  Bucket = 'item-bucket',
  FlatCap = 'item-flat-cap',
  Balaclava = 'item-balaclava',
  Socks = 'item-socks',
  Gloves = 'item-gloves',
  Scarf = 'item-scarf',
  Keychain = 'item-keychain',
  Sunglasses = 'item-sunglasses',
  Tie = 'item-tie',
  Headband = 'item-headband',
  PinCard = 'item-pin-card',
  Mug = 'item-mug',
  Plate = 'item-plate',
  Lighter = 'item-lighter',
  Belt = 'item-belt',
  RetailBox = 'item-retail-box',
  Ring = 'item-ring',
  Necklace = 'item-necklace',
  Perfume = 'item-perfume',
  BoosterBox = 'item-booster-box',
  BoosterPack = 'item-booster-pack',
  BullionBar = 'item-bullion-bar',
  Ball = 'item-ball',
  Guitar = 'item-guitar',
  Coin = 'item-coin',
  Stamp = 'item-stamp',
  Banknote = 'item-banknote',
  Figure = 'item-figure',
  FigureBox = 'item-figure-box',
  FigureLoose = 'item-figure-loose'
}

export function GetSpatialPublicResponseDataProfileFromJSON(json: any): GetSpatialPublicResponseDataProfile {
  return GetSpatialPublicResponseDataProfileFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataProfileFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataProfile {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'categorySlug': json['categorySlug'],
    'dressing': !exists(json, 'dressing') ? undefined : json['dressing'],
    'label': json['label'],
    'tagline': json['tagline'],
    'presentation': json['presentation'],
    'arrangement': !exists(json, 'arrangement') ? undefined : json['arrangement'],
    'structure': !exists(json, 'structure') ? undefined : json['structure'],
    'itemModel': !exists(json, 'itemModel') ? undefined : json['itemModel'],
    'itemModelVariants': !exists(json, 'itemModelVariants') ? undefined : (json['itemModelVariants'] === null ? null : (json['itemModelVariants'] as Array<any>).map(GetSpatialPublicResponseDataProfileItemModelVariantsItemFromJSON)),
    'itemModelPool': !exists(json, 'itemModelPool') ? undefined : (json['itemModelPool'] === null ? null : (json['itemModelPool'] as Array<any>).map(GetSpatialPublicResponseDataProfileItemModelPoolItemFromJSON)),
    'itemSize': GetSpatialPublicResponseDataProfileItemSizeFromJSON(json['itemSize']),
    'containers': ((json['containers'] as Array<any>).map(GetSpatialPublicResponseDataProfileContainersFromJSON)),
    'defaultGroupBy': ((json['defaultGroupBy'] as Array<any>).map(GetSpatialPublicResponseDataProfileDefaultGroupByItemFromJSON)),
    'defaultSortBy': ((json['defaultSortBy'] as Array<any>).map(GetSpatialPublicResponseDataProfileDefaultSortByItemFromJSON)),
    'gradedVariant': !exists(json, 'gradedVariant') ? undefined : json['gradedVariant'],
  };
}

export function GetSpatialPublicResponseDataProfileToJSON(value?: GetSpatialPublicResponseDataProfile | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'categorySlug': value.categorySlug,
    'dressing': value.dressing,
    'label': value.label,
    'tagline': value.tagline,
    'presentation': value.presentation,
    'arrangement': value.arrangement,
    'structure': value.structure,
    'itemModel': value.itemModel,
    'itemModelVariants': value.itemModelVariants === undefined ? undefined : (value.itemModelVariants === null ? null : (value.itemModelVariants as Array<any>).map(GetSpatialPublicResponseDataProfileItemModelVariantsItemToJSON)),
    'itemModelPool': value.itemModelPool === undefined ? undefined : (value.itemModelPool === null ? null : (value.itemModelPool as Array<any>).map(GetSpatialPublicResponseDataProfileItemModelPoolItemToJSON)),
    'itemSize': GetSpatialPublicResponseDataProfileItemSizeToJSON(value.itemSize),
    'containers': ((value.containers as Array<any>).map(GetSpatialPublicResponseDataProfileContainersToJSON)),
    'defaultGroupBy': ((value.defaultGroupBy as Array<any>).map(GetSpatialPublicResponseDataProfileDefaultGroupByItemToJSON)),
    'defaultSortBy': ((value.defaultSortBy as Array<any>).map(GetSpatialPublicResponseDataProfileDefaultSortByItemToJSON)),
    'gradedVariant': value.gradedVariant,
  };
}

