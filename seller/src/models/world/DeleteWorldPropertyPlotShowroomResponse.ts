import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldPropertyPlotShowroomResponseData,
  DeleteWorldPropertyPlotShowroomResponseDataFromJSON,
  DeleteWorldPropertyPlotShowroomResponseDataFromJSONTyped,
  DeleteWorldPropertyPlotShowroomResponseDataToJSON,
} from './DeleteWorldPropertyPlotShowroomResponseData.ts';

export interface DeleteWorldPropertyPlotShowroomResponse {
  data: DeleteWorldPropertyPlotShowroomResponseData;
}

export function DeleteWorldPropertyPlotShowroomResponseFromJSON(json: any): DeleteWorldPropertyPlotShowroomResponse {
  return DeleteWorldPropertyPlotShowroomResponseFromJSONTyped(json, false);
}

export function DeleteWorldPropertyPlotShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPropertyPlotShowroomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldPropertyPlotShowroomResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldPropertyPlotShowroomResponseToJSON(value?: DeleteWorldPropertyPlotShowroomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldPropertyPlotShowroomResponseDataToJSON(value.data),
  };
}

