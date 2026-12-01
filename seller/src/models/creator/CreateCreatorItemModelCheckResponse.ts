import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemModelsItemReport,
  ListCreatorItemModelsItemReportFromJSON,
  ListCreatorItemModelsItemReportFromJSONTyped,
  ListCreatorItemModelsItemReportToJSON,
} from './ListCreatorItemModelsItemReport.ts';

export interface CreateCreatorItemModelCheckResponse {
  data: ListCreatorItemModelsItemReport;
}

export function CreateCreatorItemModelCheckResponseFromJSON(json: any): CreateCreatorItemModelCheckResponse {
  return CreateCreatorItemModelCheckResponseFromJSONTyped(json, false);
}

export function CreateCreatorItemModelCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemModelCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListCreatorItemModelsItemReportFromJSON(json['data']),
  };
}

export function CreateCreatorItemModelCheckResponseToJSON(value?: CreateCreatorItemModelCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListCreatorItemModelsItemReportToJSON(value.data),
  };
}

