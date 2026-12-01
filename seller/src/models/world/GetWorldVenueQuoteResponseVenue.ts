import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldVenueQuoteResponseVenue {
  id: string;
  slug: string;
  name: string;
  building: string;
  size: GetWorldVenueQuoteResponseVenueSizeEnum;
  widthM: number;
  depthM: number;
  maxBooths: number;
  dayCents: number;
}

export enum GetWorldVenueQuoteResponseVenueSizeEnum {
  HallS = 'hall_s',
  HallM = 'hall_m',
  HallL = 'hall_l',
  FullFloor = 'full_floor'
}

export function GetWorldVenueQuoteResponseVenueFromJSON(json: any): GetWorldVenueQuoteResponseVenue {
  return GetWorldVenueQuoteResponseVenueFromJSONTyped(json, false);
}

export function GetWorldVenueQuoteResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldVenueQuoteResponseVenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'name': json['name'],
    'building': json['building'],
    'size': json['size'],
    'widthM': json['widthM'],
    'depthM': json['depthM'],
    'maxBooths': json['maxBooths'],
    'dayCents': json['dayCents'],
  };
}

export function GetWorldVenueQuoteResponseVenueToJSON(value?: GetWorldVenueQuoteResponseVenue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'name': value.name,
    'building': value.building,
    'size': value.size,
    'widthM': value.widthM,
    'depthM': value.depthM,
    'maxBooths': value.maxBooths,
    'dayCents': value.dayCents,
  };
}

