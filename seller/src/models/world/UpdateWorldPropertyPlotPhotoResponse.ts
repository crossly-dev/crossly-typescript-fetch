import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldPropertyPlotPhotoResponseData,
  UpdateWorldPropertyPlotPhotoResponseDataFromJSON,
  UpdateWorldPropertyPlotPhotoResponseDataFromJSONTyped,
  UpdateWorldPropertyPlotPhotoResponseDataToJSON,
} from './UpdateWorldPropertyPlotPhotoResponseData.ts';

export interface UpdateWorldPropertyPlotPhotoResponse {
  data: UpdateWorldPropertyPlotPhotoResponseData;
}

export function UpdateWorldPropertyPlotPhotoResponseFromJSON(json: any): UpdateWorldPropertyPlotPhotoResponse {
  return UpdateWorldPropertyPlotPhotoResponseFromJSONTyped(json, false);
}

export function UpdateWorldPropertyPlotPhotoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPropertyPlotPhotoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldPropertyPlotPhotoResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldPropertyPlotPhotoResponseToJSON(value?: UpdateWorldPropertyPlotPhotoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldPropertyPlotPhotoResponseDataToJSON(value.data),
  };
}

