import { exists, mapValues } from '../../runtime.ts';
import {
  CreateToolboxAssetUseResponseDataInserted,
  CreateToolboxAssetUseResponseDataInsertedFromJSON,
  CreateToolboxAssetUseResponseDataInsertedFromJSONTyped,
  CreateToolboxAssetUseResponseDataInsertedToJSON,
} from '../toolbox/CreateToolboxAssetUseResponseDataInserted.ts';
import {
  CreateToolboxAssetUseResponseDataNodes,
  CreateToolboxAssetUseResponseDataNodesFromJSON,
  CreateToolboxAssetUseResponseDataNodesFromJSONTyped,
  CreateToolboxAssetUseResponseDataNodesToJSON,
} from '../toolbox/CreateToolboxAssetUseResponseDataNodes.ts';
import {
  CreateWorldExperienceAssetMeshResponseDataAsset,
  CreateWorldExperienceAssetMeshResponseDataAssetFromJSON,
  CreateWorldExperienceAssetMeshResponseDataAssetFromJSONTyped,
  CreateWorldExperienceAssetMeshResponseDataAssetToJSON,
} from './CreateWorldExperienceAssetMeshResponseDataAsset.ts';
import {
  CreateWorldExperienceAssetMeshResponseDataCheck,
  CreateWorldExperienceAssetMeshResponseDataCheckFromJSON,
  CreateWorldExperienceAssetMeshResponseDataCheckFromJSONTyped,
  CreateWorldExperienceAssetMeshResponseDataCheckToJSON,
} from './CreateWorldExperienceAssetMeshResponseDataCheck.ts';

export interface CreateWorldExperienceAssetMeshResponseData {
  asset: CreateWorldExperienceAssetMeshResponseDataAsset;
  node: CreateToolboxAssetUseResponseDataNodes;
  check: CreateWorldExperienceAssetMeshResponseDataCheck;
  inserted?: CreateToolboxAssetUseResponseDataInserted | null;
}

export function CreateWorldExperienceAssetMeshResponseDataFromJSON(json: any): CreateWorldExperienceAssetMeshResponseData {
  return CreateWorldExperienceAssetMeshResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceAssetMeshResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asset': CreateWorldExperienceAssetMeshResponseDataAssetFromJSON(json['asset']),
    'node': CreateToolboxAssetUseResponseDataNodesFromJSON(json['node']),
    'check': CreateWorldExperienceAssetMeshResponseDataCheckFromJSON(json['check']),
    'inserted': !exists(json, 'inserted') ? undefined : CreateToolboxAssetUseResponseDataInsertedFromJSON(json['inserted']),
  };
}

export function CreateWorldExperienceAssetMeshResponseDataToJSON(value?: CreateWorldExperienceAssetMeshResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asset': CreateWorldExperienceAssetMeshResponseDataAssetToJSON(value.asset),
    'node': CreateToolboxAssetUseResponseDataNodesToJSON(value.node),
    'check': CreateWorldExperienceAssetMeshResponseDataCheckToJSON(value.check),
    'inserted': CreateToolboxAssetUseResponseDataInsertedToJSON(value.inserted),
  };
}

