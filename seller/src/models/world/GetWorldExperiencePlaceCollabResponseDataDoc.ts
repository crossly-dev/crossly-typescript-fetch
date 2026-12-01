import { exists } from '../../runtime.ts';
import { GetWorldExperiencePlaceDraftResponseDataProjectWorld, GetWorldExperiencePlaceDraftResponseDataProjectWorldFromJSON, GetWorldExperiencePlaceDraftResponseDataProjectWorldToJSON } from './GetWorldExperiencePlaceDraftResponseDataProjectWorld.ts';
import { PathText, PathTextFromJSON, PathTextToJSON } from '../common/PathText.ts';
export interface GetWorldExperiencePlaceCollabResponseDataDoc {
	world: GetWorldExperiencePlaceDraftResponseDataProjectWorld;
	nodes: { [key: string]: any; };
	/** Service root ids in document order. */
	roots: Array<string>;
	/** Non-Studio project files, carried through untouched. */
	files?: Array<PathText> | null;
}
export function GetWorldExperiencePlaceCollabResponseDataDocFromJSON(json: any): GetWorldExperiencePlaceCollabResponseDataDoc {
	return GetWorldExperiencePlaceCollabResponseDataDocFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceCollabResponseDataDocFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabResponseDataDoc {
	if (json == null) return json;
	return {
		'world': GetWorldExperiencePlaceDraftResponseDataProjectWorldFromJSON(json['world']),
		'nodes': json['nodes'],
		'roots': json['roots'],
		'files': !exists(json, 'files') ? undefined : (json['files'] === null ? null : (json['files'] as Array<any>).map(PathTextFromJSON)),
	};
}
export function GetWorldExperiencePlaceCollabResponseDataDocToJSON(value?: GetWorldExperiencePlaceCollabResponseDataDoc | null): any {
	if (value == null) return value;
	return {
		'world': GetWorldExperiencePlaceDraftResponseDataProjectWorldToJSON(value.world),
		'nodes': value.nodes,
		'roots': value.roots,
		'files': value.files === undefined ? undefined : (value.files === null ? null : (value.files as Array<any>).map(PathTextToJSON)),
	};
}
