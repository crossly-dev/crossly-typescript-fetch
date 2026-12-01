import { exists } from '../../runtime.ts';
import { CreateToolboxAssetUseResponseDataInserted, CreateToolboxAssetUseResponseDataInsertedFromJSON, CreateToolboxAssetUseResponseDataInsertedToJSON } from '../toolbox/CreateToolboxAssetUseResponseDataInserted.ts';
import { CreateToolboxAssetUseResponseDataNodes, CreateToolboxAssetUseResponseDataNodesFromJSON, CreateToolboxAssetUseResponseDataNodesToJSON } from '../toolbox/CreateToolboxAssetUseResponseDataNodes.ts';
import { CreateWorldExperienceAssetMeshResponseDataAsset, CreateWorldExperienceAssetMeshResponseDataAssetFromJSON, CreateWorldExperienceAssetMeshResponseDataAssetToJSON } from './CreateWorldExperienceAssetMeshResponseDataAsset.ts';
import { CreateWorldExperienceAssetMeshResponseDataCheck, CreateWorldExperienceAssetMeshResponseDataCheckFromJSON, CreateWorldExperienceAssetMeshResponseDataCheckToJSON } from './CreateWorldExperienceAssetMeshResponseDataCheck.ts';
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
	if (json == null) return json;
	return {
		'asset': CreateWorldExperienceAssetMeshResponseDataAssetFromJSON(json['asset']),
		'node': CreateToolboxAssetUseResponseDataNodesFromJSON(json['node']),
		'check': CreateWorldExperienceAssetMeshResponseDataCheckFromJSON(json['check']),
		'inserted': !exists(json, 'inserted') ? undefined : CreateToolboxAssetUseResponseDataInsertedFromJSON(json['inserted']),
	};
}
export function CreateWorldExperienceAssetMeshResponseDataToJSON(value?: CreateWorldExperienceAssetMeshResponseData | null): any {
	if (value == null) return value;
	return {
		'asset': CreateWorldExperienceAssetMeshResponseDataAssetToJSON(value.asset),
		'node': CreateToolboxAssetUseResponseDataNodesToJSON(value.node),
		'check': CreateWorldExperienceAssetMeshResponseDataCheckToJSON(value.check),
		'inserted': CreateToolboxAssetUseResponseDataInsertedToJSON(value.inserted),
	};
}
