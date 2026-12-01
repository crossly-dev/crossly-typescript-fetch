import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPublicResponseDataProfileItemSize,
  GetSpatialPublicResponseDataProfileItemSizeFromJSON,
  GetSpatialPublicResponseDataProfileItemSizeFromJSONTyped,
  GetSpatialPublicResponseDataProfileItemSizeToJSON,
} from './GetSpatialPublicResponseDataProfileItemSize.ts';
import {
  GetSpatialSpaceResponseDataSpacesFacetsItem,
  GetSpatialSpaceResponseDataSpacesFacetsItemFromJSON,
  GetSpatialSpaceResponseDataSpacesFacetsItemFromJSONTyped,
  GetSpatialSpaceResponseDataSpacesFacetsItemToJSON,
} from './GetSpatialSpaceResponseDataSpacesFacetsItem.ts';

export interface GetSpatialSpaceResponseDataSpaces {
  categorySlug: string;
  label: string;
  tagline: string;
  presentation: GetSpatialSpaceResponseDataSpacesPresentationEnum;
  itemModel?: GetSpatialSpaceResponseDataSpacesItemModelEnum;
  containers: Array<{ [key: string]: any; }>;
  itemSize: GetSpatialPublicResponseDataProfileItemSize;
  facets: Array<GetSpatialSpaceResponseDataSpacesFacetsItem>;
  gradedVariant?: string | null;
}

export enum GetSpatialSpaceResponseDataSpacesPresentationEnum {
  Flat = 'flat',
  Slabbed = 'slabbed',
  Boxed = 'boxed',
  Cased = 'cased',
  Spined = 'spined',
  Hanging = 'hanging',
  Standing = 'standing'
}/**
*/
export enum GetSpatialSpaceResponseDataSpacesItemModelEnum {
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

export function GetSpatialSpaceResponseDataSpacesFromJSON(json: any): GetSpatialSpaceResponseDataSpaces {
  return GetSpatialSpaceResponseDataSpacesFromJSONTyped(json, false);
}

export function GetSpatialSpaceResponseDataSpacesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSpaceResponseDataSpaces {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'categorySlug': json['categorySlug'],
    'label': json['label'],
    'tagline': json['tagline'],
    'presentation': json['presentation'],
    'itemModel': !exists(json, 'itemModel') ? undefined : json['itemModel'],
    'containers': json['containers'],
    'itemSize': GetSpatialPublicResponseDataProfileItemSizeFromJSON(json['itemSize']),
    'facets': ((json['facets'] as Array<any>).map(GetSpatialSpaceResponseDataSpacesFacetsItemFromJSON)),
    'gradedVariant': !exists(json, 'gradedVariant') ? undefined : json['gradedVariant'],
  };
}

export function GetSpatialSpaceResponseDataSpacesToJSON(value?: GetSpatialSpaceResponseDataSpaces | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'categorySlug': value.categorySlug,
    'label': value.label,
    'tagline': value.tagline,
    'presentation': value.presentation,
    'itemModel': value.itemModel,
    'containers': value.containers,
    'itemSize': GetSpatialPublicResponseDataProfileItemSizeToJSON(value.itemSize),
    'facets': ((value.facets as Array<any>).map(GetSpatialSpaceResponseDataSpacesFacetsItemToJSON)),
    'gradedVariant': value.gradedVariant,
  };
}

