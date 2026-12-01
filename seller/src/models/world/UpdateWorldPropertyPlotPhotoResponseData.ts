import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPropertyRentalResponseDataPhoto,
  GetWorldPropertyRentalResponseDataPhotoFromJSON,
  GetWorldPropertyRentalResponseDataPhotoFromJSONTyped,
  GetWorldPropertyRentalResponseDataPhotoToJSON,
} from './GetWorldPropertyRentalResponseDataPhoto.ts';

export interface UpdateWorldPropertyPlotPhotoResponseData {
  photo: GetWorldPropertyRentalResponseDataPhoto;
}

export function UpdateWorldPropertyPlotPhotoResponseDataFromJSON(json: any): UpdateWorldPropertyPlotPhotoResponseData {
  return UpdateWorldPropertyPlotPhotoResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldPropertyPlotPhotoResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPropertyPlotPhotoResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'photo': GetWorldPropertyRentalResponseDataPhotoFromJSON(json['photo']),
  };
}

export function UpdateWorldPropertyPlotPhotoResponseDataToJSON(value?: UpdateWorldPropertyPlotPhotoResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'photo': GetWorldPropertyRentalResponseDataPhotoToJSON(value.photo),
  };
}

