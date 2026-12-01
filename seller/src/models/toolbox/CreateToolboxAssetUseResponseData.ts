import { exists } from '../../runtime.ts';
import { CreateToolboxAssetUseResponseDataCredits, CreateToolboxAssetUseResponseDataCreditsFromJSON, CreateToolboxAssetUseResponseDataCreditsToJSON } from './CreateToolboxAssetUseResponseDataCredits.ts';
import { CreateToolboxAssetUseResponseDataInserted, CreateToolboxAssetUseResponseDataInsertedFromJSON, CreateToolboxAssetUseResponseDataInsertedToJSON } from './CreateToolboxAssetUseResponseDataInserted.ts';
import { CreateToolboxAssetUseResponseDataNodes, CreateToolboxAssetUseResponseDataNodesFromJSON, CreateToolboxAssetUseResponseDataNodesToJSON } from './CreateToolboxAssetUseResponseDataNodes.ts';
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
	if (json == null) return json;
	return {
		'nodes': ((json['nodes'] as Array<any>).map(CreateToolboxAssetUseResponseDataNodesFromJSON)),
		'version': json['version'],
		'credits': ((json['credits'] as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsFromJSON)),
		'inserted': !exists(json, 'inserted') ? undefined : CreateToolboxAssetUseResponseDataInsertedFromJSON(json['inserted']),
	};
}
export function CreateToolboxAssetUseResponseDataToJSON(value?: CreateToolboxAssetUseResponseData | null): any {
	if (value == null) return value;
	return {
		'nodes': ((value.nodes as Array<any>).map(CreateToolboxAssetUseResponseDataNodesToJSON)),
		'version': value.version,
		'credits': ((value.credits as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsToJSON)),
		'inserted': CreateToolboxAssetUseResponseDataInsertedToJSON(value.inserted),
	};
}
