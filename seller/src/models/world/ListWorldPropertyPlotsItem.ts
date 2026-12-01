import { exists, mapValues } from '../../runtime.ts';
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

export interface ListWorldPropertyPlotsItem {
  plotId: string;
  label: string;
  street: NameSlug;
  number: number;
  tenure: ListWorldPropertyPlotsItemTenureEnum;
  /**
   * owned: the deed's standing; rented: 'active'.
   */
  standing: ListWorldPropertyPlotsItemStandingEnum;
  paidThrough?: string | null;
  maintenanceWeeklyCents?: number | null;
  rentWeeklyCents?: number | null;
  showroom?: GetWorldPropertyPlotResponseDataShowroom | null;
  letting?: GetWorldPropertyPlotResponseDataLetting | null;
  listing?: ListingIdPriceCents | null;
  deedId?: string | null;
  leaseId?: string | null;
  visitPath: string;
  render: GetWorldPropertyRentalResponseDataRender;
  photo: GetWorldPropertyRentalResponseDataPhoto;
}

export enum ListWorldPropertyPlotsItemTenureEnum {
  Owned = 'owned',
  Rented = 'rented'
}/**
*/
export enum ListWorldPropertyPlotsItemStandingEnum {
  Active = 'active',
  Grace = 'grace',
  Rented = 'rented',
  Delinquent = 'delinquent',
  Foreclosed = 'foreclosed'
}

export function ListWorldPropertyPlotsItemFromJSON(json: any): ListWorldPropertyPlotsItem {
  return ListWorldPropertyPlotsItemFromJSONTyped(json, false);
}

export function ListWorldPropertyPlotsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPropertyPlotsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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
    'render': GetWorldPropertyRentalResponseDataRenderFromJSON(json['render']),
    'photo': GetWorldPropertyRentalResponseDataPhotoFromJSON(json['photo']),
  };
}

export function ListWorldPropertyPlotsItemToJSON(value?: ListWorldPropertyPlotsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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
    'render': GetWorldPropertyRentalResponseDataRenderToJSON(value.render),
    'photo': GetWorldPropertyRentalResponseDataPhotoToJSON(value.photo),
  };
}

