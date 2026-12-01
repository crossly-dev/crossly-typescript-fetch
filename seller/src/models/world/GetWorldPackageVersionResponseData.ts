import { exists, mapValues } from '../../runtime.ts';
import {
  CreateToolboxAssetUseResponseDataNodes,
  CreateToolboxAssetUseResponseDataNodesFromJSON,
  CreateToolboxAssetUseResponseDataNodesFromJSONTyped,
  CreateToolboxAssetUseResponseDataNodesToJSON,
} from '../toolbox/CreateToolboxAssetUseResponseDataNodes.ts';

export interface GetWorldPackageVersionResponseData {
  number: number;
  notes: string;
  contentHash: string;
  sha256: string;
  bytes: number;
  nodeCount: number;
  hasScripts: boolean;
  createdAt: string;
  node: CreateToolboxAssetUseResponseDataNodes;
}

export function GetWorldPackageVersionResponseDataFromJSON(json: any): GetWorldPackageVersionResponseData {
  return GetWorldPackageVersionResponseDataFromJSONTyped(json, false);
}

export function GetWorldPackageVersionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPackageVersionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'number': json['number'],
    'notes': json['notes'],
    'contentHash': json['contentHash'],
    'sha256': json['sha256'],
    'bytes': json['bytes'],
    'nodeCount': json['nodeCount'],
    'hasScripts': json['hasScripts'],
    'createdAt': json['createdAt'],
    'node': CreateToolboxAssetUseResponseDataNodesFromJSON(json['node']),
  };
}

export function GetWorldPackageVersionResponseDataToJSON(value?: GetWorldPackageVersionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'number': value.number,
    'notes': value.notes,
    'contentHash': value.contentHash,
    'sha256': value.sha256,
    'bytes': value.bytes,
    'nodeCount': value.nodeCount,
    'hasScripts': value.hasScripts,
    'createdAt': value.createdAt,
    'node': CreateToolboxAssetUseResponseDataNodesToJSON(value.node),
  };
}

