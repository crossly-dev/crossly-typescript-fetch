import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialShopNeighbourhoodResponseDataOneOf1Shop,
  GetSpatialShopNeighbourhoodResponseDataOneOf1ShopFromJSON,
  GetSpatialShopNeighbourhoodResponseDataOneOf1ShopFromJSONTyped,
  GetSpatialShopNeighbourhoodResponseDataOneOf1ShopToJSON,
} from '../spatial/GetSpatialShopNeighbourhoodResponseDataOneOf1Shop.ts';
import {
  GetWorldMarketResponseDataHistory,
  GetWorldMarketResponseDataHistoryFromJSON,
  GetWorldMarketResponseDataHistoryFromJSONTyped,
  GetWorldMarketResponseDataHistoryToJSON,
} from './GetWorldMarketResponseDataHistory.ts';
import {
  GetWorldMarketResponseDataNeighbours,
  GetWorldMarketResponseDataNeighboursFromJSON,
  GetWorldMarketResponseDataNeighboursFromJSONTyped,
  GetWorldMarketResponseDataNeighboursToJSON,
} from './GetWorldMarketResponseDataNeighbours.ts';
import {
  GetWorldMarketResponseDataTraffic,
  GetWorldMarketResponseDataTrafficFromJSON,
  GetWorldMarketResponseDataTrafficFromJSONTyped,
  GetWorldMarketResponseDataTrafficToJSON,
} from './GetWorldMarketResponseDataTraffic.ts';
import {
  GetWorldPropertyPlotResponseDataLetting,
  GetWorldPropertyPlotResponseDataLettingFromJSON,
  GetWorldPropertyPlotResponseDataLettingFromJSONTyped,
  GetWorldPropertyPlotResponseDataLettingToJSON,
} from './GetWorldPropertyPlotResponseDataLetting.ts';
import {
  GetWorldPropertyPlotResponseDataShowroom,
  GetWorldPropertyPlotResponseDataShowroomFromJSON,
  GetWorldPropertyPlotResponseDataShowroomFromJSONTyped,
  GetWorldPropertyPlotResponseDataShowroomToJSON,
} from './GetWorldPropertyPlotResponseDataShowroom.ts';
import {
  GetWorldPropertyPlotResponseDataValue,
  GetWorldPropertyPlotResponseDataValueFromJSON,
  GetWorldPropertyPlotResponseDataValueFromJSONTyped,
  GetWorldPropertyPlotResponseDataValueToJSON,
} from './GetWorldPropertyPlotResponseDataValue.ts';
import {
  GetWorldPropertyRentalResponseDataPhoto,
  GetWorldPropertyRentalResponseDataPhotoFromJSON,
  GetWorldPropertyRentalResponseDataPhotoFromJSONTyped,
  GetWorldPropertyRentalResponseDataPhotoToJSON,
} from './GetWorldPropertyRentalResponseDataPhoto.ts';
import {
  GetWorldPropertyRentalResponseDataRender,
  GetWorldPropertyRentalResponseDataRenderFromJSON,
  GetWorldPropertyRentalResponseDataRenderFromJSONTyped,
  GetWorldPropertyRentalResponseDataRenderToJSON,
} from './GetWorldPropertyRentalResponseDataRender.ts';
import {
  ListingIdPriceCents,
  ListingIdPriceCentsFromJSON,
  ListingIdPriceCentsFromJSONTyped,
  ListingIdPriceCentsToJSON,
} from '../common/ListingIdPriceCents.ts';
import {
  NameSlug,
  NameSlugFromJSON,
  NameSlugFromJSONTyped,
  NameSlugToJSON,
} from '../common/NameSlug.ts';

export interface GetWorldPropertyPlotResponseData {
  traffic: GetWorldMarketResponseDataTraffic;
  neighbours: Array<GetWorldMarketResponseDataNeighbours>;
  render: GetWorldPropertyRentalResponseDataRender;
  history: Array<GetWorldMarketResponseDataHistory>;
  value: GetWorldPropertyPlotResponseDataValue;
  /**
   * The store's showrooms that may stand here (assign.ts has the last word).
   */
  showrooms: Array<GetSpatialShopNeighbourhoodResponseDataOneOf1Shop>;
  plotId: string;
  label: string;
  street: NameSlug;
  number: number;
  tenure: GetWorldPropertyPlotResponseDataTenureEnum;
  /**
   * owned: the deed's standing; rented: 'active'.
   */
  standing: GetWorldPropertyPlotResponseDataStandingEnum;
  paidThrough?: string | null;
  maintenanceWeeklyCents?: number | null;
  rentWeeklyCents?: number | null;
  showroom?: GetWorldPropertyPlotResponseDataShowroom | null;
  letting?: GetWorldPropertyPlotResponseDataLetting | null;
  listing?: ListingIdPriceCents | null;
  deedId?: string | null;
  leaseId?: string | null;
  visitPath: string;
  photo: GetWorldPropertyRentalResponseDataPhoto;
}

export enum GetWorldPropertyPlotResponseDataTenureEnum {
  Owned = 'owned',
  Rented = 'rented'
}/**
*/
export enum GetWorldPropertyPlotResponseDataStandingEnum {
  Active = 'active',
  Grace = 'grace',
  Rented = 'rented',
  Delinquent = 'delinquent',
  Foreclosed = 'foreclosed'
}

export function GetWorldPropertyPlotResponseDataFromJSON(json: any): GetWorldPropertyPlotResponseData {
  return GetWorldPropertyPlotResponseDataFromJSONTyped(json, false);
}

export function GetWorldPropertyPlotResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyPlotResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'traffic': GetWorldMarketResponseDataTrafficFromJSON(json['traffic']),
    'neighbours': ((json['neighbours'] as Array<any>).map(GetWorldMarketResponseDataNeighboursFromJSON)),
    'render': GetWorldPropertyRentalResponseDataRenderFromJSON(json['render']),
    'history': ((json['history'] as Array<any>).map(GetWorldMarketResponseDataHistoryFromJSON)),
    'value': GetWorldPropertyPlotResponseDataValueFromJSON(json['value']),
    'showrooms': ((json['showrooms'] as Array<any>).map(GetSpatialShopNeighbourhoodResponseDataOneOf1ShopFromJSON)),
    'plotId': json['plotId'],
    'label': json['label'],
    'street': NameSlugFromJSON(json['street']),
    'number': json['number'],
    'tenure': json['tenure'],
    'standing': json['standing'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'maintenanceWeeklyCents': !exists(json, 'maintenanceWeeklyCents') ? undefined : json['maintenanceWeeklyCents'],
    'rentWeeklyCents': !exists(json, 'rentWeeklyCents') ? undefined : json['rentWeeklyCents'],
    'showroom': !exists(json, 'showroom') ? undefined : GetWorldPropertyPlotResponseDataShowroomFromJSON(json['showroom']),
    'letting': !exists(json, 'letting') ? undefined : GetWorldPropertyPlotResponseDataLettingFromJSON(json['letting']),
    'listing': !exists(json, 'listing') ? undefined : ListingIdPriceCentsFromJSON(json['listing']),
    'deedId': !exists(json, 'deedId') ? undefined : json['deedId'],
    'leaseId': !exists(json, 'leaseId') ? undefined : json['leaseId'],
    'visitPath': json['visitPath'],
    'photo': GetWorldPropertyRentalResponseDataPhotoFromJSON(json['photo']),
  };
}

export function GetWorldPropertyPlotResponseDataToJSON(value?: GetWorldPropertyPlotResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'traffic': GetWorldMarketResponseDataTrafficToJSON(value.traffic),
    'neighbours': ((value.neighbours as Array<any>).map(GetWorldMarketResponseDataNeighboursToJSON)),
    'render': GetWorldPropertyRentalResponseDataRenderToJSON(value.render),
    'history': ((value.history as Array<any>).map(GetWorldMarketResponseDataHistoryToJSON)),
    'value': GetWorldPropertyPlotResponseDataValueToJSON(value.value),
    'showrooms': ((value.showrooms as Array<any>).map(GetSpatialShopNeighbourhoodResponseDataOneOf1ShopToJSON)),
    'plotId': value.plotId,
    'label': value.label,
    'street': NameSlugToJSON(value.street),
    'number': value.number,
    'tenure': value.tenure,
    'standing': value.standing,
    'paidThrough': value.paidThrough,
    'maintenanceWeeklyCents': value.maintenanceWeeklyCents,
    'rentWeeklyCents': value.rentWeeklyCents,
    'showroom': GetWorldPropertyPlotResponseDataShowroomToJSON(value.showroom),
    'letting': GetWorldPropertyPlotResponseDataLettingToJSON(value.letting),
    'listing': ListingIdPriceCentsToJSON(value.listing),
    'deedId': value.deedId,
    'leaseId': value.leaseId,
    'visitPath': value.visitPath,
    'photo': GetWorldPropertyRentalResponseDataPhotoToJSON(value.photo),
  };
}

