import { exists, mapValues } from '../../runtime.ts';
import {
  CreateToolboxAssetUseResponseDataCredits,
  CreateToolboxAssetUseResponseDataCreditsFromJSON,
  CreateToolboxAssetUseResponseDataCreditsFromJSONTyped,
  CreateToolboxAssetUseResponseDataCreditsToJSON,
} from './CreateToolboxAssetUseResponseDataCredits.ts';
import {
  CreateToolboxAssetUseResponseDataInserted,
  CreateToolboxAssetUseResponseDataInsertedFromJSON,
  CreateToolboxAssetUseResponseDataInsertedFromJSONTyped,
  CreateToolboxAssetUseResponseDataInsertedToJSON,
} from './CreateToolboxAssetUseResponseDataInserted.ts';
import {
  CreateToolboxAssetUseResponseDataNodes,
  CreateToolboxAssetUseResponseDataNodesFromJSON,
  CreateToolboxAssetUseResponseDataNodesFromJSONTyped,
  CreateToolboxAssetUseResponseDataNodesToJSON,
} from './CreateToolboxAssetUseResponseDataNodes.ts';

export interface CreateToolboxAssetUseResponseData {
  nodes: Array<CreateToolboxAssetUseResponseDataNodes>;
  version: number;
  credits: Array<CreateToolboxAssetUseResponseDataCredits>;
  inserted?: CreateToolboxAssetUseResponseDataInserted | null;
}

export function CreateToolboxAssetUseResponseDataFromJSON(json: any): CreateToolboxAssetUseResponseData {
  return CreateToolboxAssetUseResponseDataFromJSONTyped(json, false);
}

export function CreateToolboxAssetUseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodes': ((json['nodes'] as Array<any>).map(CreateToolboxAssetUseResponseDataNodesFromJSON)),
    'version': json['version'],
    'credits': ((json['credits'] as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsFromJSON)),
    'inserted': !exists(json, 'inserted') ? undefined : CreateToolboxAssetUseResponseDataInsertedFromJSON(json['inserted']),
  };
}

export function CreateToolboxAssetUseResponseDataToJSON(value?: CreateToolboxAssetUseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodes': ((value.nodes as Array<any>).map(CreateToolboxAssetUseResponseDataNodesToJSON)),
    'version': value.version,
    'credits': ((value.credits as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsToJSON)),
    'inserted': CreateToolboxAssetUseResponseDataInsertedToJSON(value.inserted),
  };
}

