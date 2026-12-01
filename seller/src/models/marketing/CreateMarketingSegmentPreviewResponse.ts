import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketingSegmentPreviewResponseData,
  CreateMarketingSegmentPreviewResponseDataFromJSON,
  CreateMarketingSegmentPreviewResponseDataFromJSONTyped,
  CreateMarketingSegmentPreviewResponseDataToJSON,
} from './CreateMarketingSegmentPreviewResponseData.ts';

export interface CreateMarketingSegmentPreviewResponse {
  data: CreateMarketingSegmentPreviewResponseData;
}

export function CreateMarketingSegmentPreviewResponseFromJSON(json: any): CreateMarketingSegmentPreviewResponse {
  return CreateMarketingSegmentPreviewResponseFromJSONTyped(json, false);
}

export function CreateMarketingSegmentPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSegmentPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateMarketingSegmentPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateMarketingSegmentPreviewResponseToJSON(value?: CreateMarketingSegmentPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateMarketingSegmentPreviewResponseDataToJSON(value.data),
  };
}

