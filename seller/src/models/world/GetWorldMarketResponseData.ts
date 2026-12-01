import { exists, mapValues } from '../../runtime.ts';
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
  GetWorldMarketResponseDataPhoto,
  GetWorldMarketResponseDataPhotoFromJSON,
  GetWorldMarketResponseDataPhotoFromJSONTyped,
  GetWorldMarketResponseDataPhotoToJSON,
} from './GetWorldMarketResponseDataPhoto.ts';
import {
  GetWorldMarketResponseDataSale,
  GetWorldMarketResponseDataSaleFromJSON,
  GetWorldMarketResponseDataSaleFromJSONTyped,
  GetWorldMarketResponseDataSaleToJSON,
} from './GetWorldMarketResponseDataSale.ts';
import {
  GetWorldMarketResponseDataStreet,
  GetWorldMarketResponseDataStreetFromJSON,
  GetWorldMarketResponseDataStreetFromJSONTyped,
  GetWorldMarketResponseDataStreetToJSON,
} from './GetWorldMarketResponseDataStreet.ts';
import {
  GetWorldMarketResponseDataTraffic,
  GetWorldMarketResponseDataTrafficFromJSON,
  GetWorldMarketResponseDataTrafficFromJSONTyped,
  GetWorldMarketResponseDataTrafficToJSON,
} from './GetWorldMarketResponseDataTraffic.ts';
import {
  GetWorldPropertyRentalResponseDataRender,
  GetWorldPropertyRentalResponseDataRenderFromJSON,
  GetWorldPropertyRentalResponseDataRenderFromJSONTyped,
  GetWorldPropertyRentalResponseDataRenderToJSON,
} from './GetWorldPropertyRentalResponseDataRender.ts';

export interface GetWorldMarketResponseData {
  kind: GetWorldMarketResponseDataKindEnum;
  id: string;
  title: string;
  street: GetWorldMarketResponseDataStreet;
  number?: number | null;
  frontageM?: number | null;
  size?: GetWorldMarketResponseDataSizeEnum;
  sale?: GetWorldMarketResponseDataSale | null;
  rent?: GetWorldMarketResponseDataSale | null;
  traffic: GetWorldMarketResponseDataTraffic;
  neighbours: Array<GetWorldMarketResponseDataNeighbours>;
  history: Array<GetWorldMarketResponseDataHistory>;
  /**
   * The caller owns it (they see "Manage" instead of Buy).
   */
  mine: boolean;
  /**
   * Where to walk to it: `/c/<street>/<n>` or `/c/<street>`.
   */
  visitPath: string;
  render: GetWorldPropertyRentalResponseDataRender;
  photo?: GetWorldMarketResponseDataPhoto | null;
}

export enum GetWorldMarketResponseDataKindEnum {
  Plot = 'plot',
  Street = 'street'
}/**
*/
export enum GetWorldMarketResponseDataSizeEnum {
  Small = 'small',
  Large = 'large',
  Medium = 'medium'
}

export function GetWorldMarketResponseDataFromJSON(json: any): GetWorldMarketResponseData {
  return GetWorldMarketResponseDataFromJSONTyped(json, false);
}

export function GetWorldMarketResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
    'title': json['title'],
    'street': GetWorldMarketResponseDataStreetFromJSON(json['street']),
    'number': !exists(json, 'number') ? undefined : json['number'],
    'frontageM': !exists(json, 'frontageM') ? undefined : json['frontageM'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'sale': !exists(json, 'sale') ? undefined : GetWorldMarketResponseDataSaleFromJSON(json['sale']),
    'rent': !exists(json, 'rent') ? undefined : GetWorldMarketResponseDataSaleFromJSON(json['rent']),
    'traffic': GetWorldMarketResponseDataTrafficFromJSON(json['traffic']),
    'neighbours': ((json['neighbours'] as Array<any>).map(GetWorldMarketResponseDataNeighboursFromJSON)),
    'history': ((json['history'] as Array<any>).map(GetWorldMarketResponseDataHistoryFromJSON)),
    'mine': json['mine'],
    'visitPath': json['visitPath'],
    'render': GetWorldPropertyRentalResponseDataRenderFromJSON(json['render']),
    'photo': !exists(json, 'photo') ? undefined : GetWorldMarketResponseDataPhotoFromJSON(json['photo']),
  };
}

export function GetWorldMarketResponseDataToJSON(value?: GetWorldMarketResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'title': value.title,
    'street': GetWorldMarketResponseDataStreetToJSON(value.street),
    'number': value.number,
    'frontageM': value.frontageM,
    'size': value.size,
    'sale': GetWorldMarketResponseDataSaleToJSON(value.sale),
    'rent': GetWorldMarketResponseDataSaleToJSON(value.rent),
    'traffic': GetWorldMarketResponseDataTrafficToJSON(value.traffic),
    'neighbours': ((value.neighbours as Array<any>).map(GetWorldMarketResponseDataNeighboursToJSON)),
    'history': ((value.history as Array<any>).map(GetWorldMarketResponseDataHistoryToJSON)),
    'mine': value.mine,
    'visitPath': value.visitPath,
    'render': GetWorldPropertyRentalResponseDataRenderToJSON(value.render),
    'photo': GetWorldMarketResponseDataPhotoToJSON(value.photo),
  };
}

