import { exists } from '../../runtime.ts';
import { GetDeveloperAppHealthResponseDataAtlasConsents, GetDeveloperAppHealthResponseDataAtlasConsentsFromJSON, GetDeveloperAppHealthResponseDataAtlasConsentsToJSON } from './GetDeveloperAppHealthResponseDataAtlasConsents.ts';
import { GetDeveloperAppHealthResponseDataAtlasTokenEndpoint, GetDeveloperAppHealthResponseDataAtlasTokenEndpointFromJSON, GetDeveloperAppHealthResponseDataAtlasTokenEndpointToJSON } from './GetDeveloperAppHealthResponseDataAtlasTokenEndpoint.ts';
/**
 * What Atlas (the authorization server) knows that the request audit cannot see: who authorized the app
 * (counts and scopes, never who) and the token endpoint's OAuth errors by code (atlas.ts). Null with
 * `atlasNote` when the app is not on Atlas or Atlas could not be read.
 */
export interface GetDeveloperAppHealthResponseDataAtlas {
	consents?: GetDeveloperAppHealthResponseDataAtlasConsents | null;
	tokenEndpoint?: GetDeveloperAppHealthResponseDataAtlasTokenEndpoint | null;
}
export function GetDeveloperAppHealthResponseDataAtlasFromJSON(json: any): GetDeveloperAppHealthResponseDataAtlas {
	return GetDeveloperAppHealthResponseDataAtlasFromJSONTyped(json, false);
}
export function GetDeveloperAppHealthResponseDataAtlasFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataAtlas {
	if (json == null) return json;
	return {
		'consents': !exists(json, 'consents') ? undefined : GetDeveloperAppHealthResponseDataAtlasConsentsFromJSON(json['consents']),
		'tokenEndpoint': !exists(json, 'tokenEndpoint') ? undefined : GetDeveloperAppHealthResponseDataAtlasTokenEndpointFromJSON(json['tokenEndpoint']),
	};
}
export function GetDeveloperAppHealthResponseDataAtlasToJSON(value?: GetDeveloperAppHealthResponseDataAtlas | null): any {
	if (value == null) return value;
	return {
		'consents': GetDeveloperAppHealthResponseDataAtlasConsentsToJSON(value.consents),
		'tokenEndpoint': GetDeveloperAppHealthResponseDataAtlasTokenEndpointToJSON(value.tokenEndpoint),
	};
}
