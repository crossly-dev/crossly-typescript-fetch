import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmDesignerChainAutoUnlockResponseData,
  CreateCosmDesignerChainAutoUnlockResponseDataFromJSON,
  CreateCosmDesignerChainAutoUnlockResponseDataFromJSONTyped,
  CreateCosmDesignerChainAutoUnlockResponseDataToJSON,
} from './CreateCosmDesignerChainAutoUnlockResponseData.ts';

export interface CreateCosmDesignerChainAutoUnlockResponse {
  data: CreateCosmDesignerChainAutoUnlockResponseData;
}

export function CreateCosmDesignerChainAutoUnlockResponseFromJSON(json: any): CreateCosmDesignerChainAutoUnlockResponse {
  return CreateCosmDesignerChainAutoUnlockResponseFromJSONTyped(json, false);
}

export function CreateCosmDesignerChainAutoUnlockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainAutoUnlockResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmDesignerChainAutoUnlockResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmDesignerChainAutoUnlockResponseToJSON(value?: CreateCosmDesignerChainAutoUnlockResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmDesignerChainAutoUnlockResponseDataToJSON(value.data),
  };
}

