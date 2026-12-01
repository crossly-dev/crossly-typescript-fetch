import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmDesignerChainUnlockResponseData,
  CreateCosmDesignerChainUnlockResponseDataFromJSON,
  CreateCosmDesignerChainUnlockResponseDataFromJSONTyped,
  CreateCosmDesignerChainUnlockResponseDataToJSON,
} from './CreateCosmDesignerChainUnlockResponseData.ts';

export interface CreateCosmDesignerChainUnlockResponse {
  data: CreateCosmDesignerChainUnlockResponseData;
}

export function CreateCosmDesignerChainUnlockResponseFromJSON(json: any): CreateCosmDesignerChainUnlockResponse {
  return CreateCosmDesignerChainUnlockResponseFromJSONTyped(json, false);
}

export function CreateCosmDesignerChainUnlockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainUnlockResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmDesignerChainUnlockResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmDesignerChainUnlockResponseToJSON(value?: CreateCosmDesignerChainUnlockResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmDesignerChainUnlockResponseDataToJSON(value.data),
  };
}

