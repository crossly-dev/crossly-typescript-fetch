import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldInteractiveDesignDraftResponseData,
  UpdateWorldInteractiveDesignDraftResponseDataFromJSON,
  UpdateWorldInteractiveDesignDraftResponseDataFromJSONTyped,
  UpdateWorldInteractiveDesignDraftResponseDataToJSON,
} from './UpdateWorldInteractiveDesignDraftResponseData.ts';

export interface UpdateWorldInteractiveDesignDraftResponse {
  data: UpdateWorldInteractiveDesignDraftResponseData;
}

export function UpdateWorldInteractiveDesignDraftResponseFromJSON(json: any): UpdateWorldInteractiveDesignDraftResponse {
  return UpdateWorldInteractiveDesignDraftResponseFromJSONTyped(json, false);
}

export function UpdateWorldInteractiveDesignDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldInteractiveDesignDraftResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldInteractiveDesignDraftResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldInteractiveDesignDraftResponseToJSON(value?: UpdateWorldInteractiveDesignDraftResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldInteractiveDesignDraftResponseDataToJSON(value.data),
  };
}

