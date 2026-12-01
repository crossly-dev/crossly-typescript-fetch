import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldInteractiveDesignResponseData,
  DeleteWorldInteractiveDesignResponseDataFromJSON,
  DeleteWorldInteractiveDesignResponseDataFromJSONTyped,
  DeleteWorldInteractiveDesignResponseDataToJSON,
} from './DeleteWorldInteractiveDesignResponseData.ts';

export interface DeleteWorldInteractiveDesignResponse {
  data: DeleteWorldInteractiveDesignResponseData;
}

export function DeleteWorldInteractiveDesignResponseFromJSON(json: any): DeleteWorldInteractiveDesignResponse {
  return DeleteWorldInteractiveDesignResponseFromJSONTyped(json, false);
}

export function DeleteWorldInteractiveDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldInteractiveDesignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldInteractiveDesignResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldInteractiveDesignResponseToJSON(value?: DeleteWorldInteractiveDesignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldInteractiveDesignResponseDataToJSON(value.data),
  };
}

